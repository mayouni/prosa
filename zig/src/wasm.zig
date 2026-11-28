//! The wasm export surface of the Prosa court: the core and nothing else, for wasm32-freestanding with no imports.
//!
//!   prosa_alloc(len) -> ptr                    memory for the loader to write a string into
//!   prosa_free(ptr, len)                       gives it back
//!   prosa_check(proz, proz_len, text, text_len, level) -> ptr
//!       One .proz source, and one Markdown text or none (text_len 0). `USE "prosa:reader_rights"` is answered from the
//!       constitution built in; any other USE is an UNKNOWN_REFERENCE. With a text, each PIECE of the source is judged
//!       on it, or its first STYLE when it declares no PIECE. ptr is a block: a 4-byte little-endian length, then the
//!       envelope `prosa check --json` prints, as UTF-8; free it as (ptr, 4 + length). 0 when memory runs out.
//!   prosa_check_files(proz, proz_len, files, files_len, level) -> ptr
//!       One .proz source and a map of texts in place of a folder. files holds, for each text, a 4-byte little-endian
//!       length and its name, then a 4-byte little-endian length and its text. A name is a path relative to the .proz,
//!       with forward slashes. Each PIECE is judged on the text its FILE names, or on each text its FILES pattern
//!       matches; a FILE the map lacks is a PIECE_FILE_NOT_FOUND. An ALLOW applies to the text its FILE names. The
//!       block that comes back is the one of prosa_check; 0 also when the map is malformed.

const std = @import("std");
const core = @import("core.zig");

const backing = std.heap.wasm_allocator;
const violations_json = @embedFile("violations.json");
const reader_rights = @embedFile("reader_rights.proz");

export fn prosa_alloc(len: usize) usize {
    const s = backing.alloc(u8, len) catch return 0;
    return @intFromPtr(s.ptr);
}
export fn prosa_free(ptr: usize, len: usize) void {
    if (ptr == 0) return;
    backing.free(@as([*]u8, @ptrFromInt(ptr))[0..len]);
}
fn bytes(ptr: usize, len: usize) []const u8 {
    if (len == 0) return "";
    return @as([*]const u8, @ptrFromInt(ptr))[0..len];
}
export fn prosa_check(proz: usize, proz_len: usize, text: usize, text_len: usize, level: i32) usize {
    var arena = std.heap.ArenaAllocator.init(backing);
    defer arena.deinit();
    core.gpa = arena.allocator();
    core.crashed = false;
    const res = check(bytes(proz, proz_len), if (text_len == 0) null else bytes(text, text_len), null, level) catch return 0;
    return wrap(res);
}
export fn prosa_check_files(proz: usize, proz_len: usize, files: usize, files_len: usize, level: i32) usize {
    var arena = std.heap.ArenaAllocator.init(backing);
    defer arena.deinit();
    core.gpa = arena.allocator();
    core.crashed = false;
    const map = readMap(bytes(files, files_len)) catch return 0;
    const res = check(bytes(proz, proz_len), null, map, level) catch return 0;
    return wrap(res);
}
fn wrap(res: []const u8) usize {
    const block = backing.alloc(u8, 4 + res.len) catch return 0;
    std.mem.writeInt(u32, block[0..4], @intCast(res.len), .little);
    @memcpy(block[4..], res);
    return @intFromPtr(block.ptr);
}

// ---------------------------------------------------------------- the map of texts

const Entry = struct { name: []const u8, text: []const u8 };
fn readMap(b: []const u8) ![]const Entry {
    var out: core.Vec(Entry) = .{};
    var i: usize = 0;
    while (i < b.len) {
        const name = try field(b, &i);
        const text = try field(b, &i);
        out.add(.{ .name = clean(name), .text = text });
    }
    return out.items();
}
fn field(b: []const u8, i: *usize) ![]const u8 {
    if (b.len - i.* < 4) return error.BadMap;
    const n = std.mem.readInt(u32, b[i.*..][0..4], .little);
    i.* += 4;
    if (b.len - i.* < n) return error.BadMap;
    const s = b[i.* .. i.* + n];
    i.* += n;
    return s;
}
/// A name as the map compares it: forward slashes, no leading `./`.
fn clean(name: []const u8) []const u8 {
    const s = core.gpa.dupe(u8, name) catch return name;
    std.mem.replaceScalar(u8, s, '\\', '/');
    var t: []const u8 = s;
    while (std.mem.startsWith(u8, t, "./")) t = t[2..];
    return t;
}
fn globMatch(p: []const u8, s: []const u8) bool {
    if (p.len == 0) return s.len == 0;
    if (std.mem.startsWith(u8, p, "**/")) {
        if (globMatch(p[3..], s)) return true;
        for (s, 0..) |c, i| {
            if (c == '/' and globMatch(p[3..], s[i + 1 ..])) return true;
        }
        return false;
    }
    if (p[0] == '*') {
        var i: usize = 0;
        while (true) : (i += 1) {
            if (globMatch(p[1..], s[i..])) return true;
            if (i >= s.len or s[i] == '/') return false;
        }
    }
    if (s.len == 0) return false;
    if (p[0] == '?') return s[0] != '/' and globMatch(p[1..], s[1..]);
    return p[0] == s[0] and globMatch(p[1..], s[1..]);
}
fn allowMatches(a: *const core.Decl, file: []const u8) bool {
    const want = core.strT(a, "FILE") orelse return false;
    return std.mem.eql(u8, clean(want), file);
}
const Job = struct { name: []const u8, text: []const u8, piece: *core.Decl };

// ---------------------------------------------------------------- the check

fn check(src: []const u8, text: ?[]const u8, files: ?[]const Entry, level_in: i32) ![]const u8 {
    const level: i64 = if (level_in < 1) 4 else level_in;
    const contract = try core.loadContract(violations_json);
    var decls: core.Vec(*core.Decl) = .{};
    var diags: core.Vec(core.Diag) = .{};
    const r = core.parse(src, "input.proz", &contract);
    var used = false;
    for (r.uses) |u| {
        if (std.mem.eql(u8, u.path, "prosa:reader_rights")) {
            if (used) continue;
            used = true;
            const c = core.parse(reader_rights, "constitution/reader_rights.proz", &contract);
            decls.addAll(c.decls);
            diags.addAll(c.diags);
        } else diags.add(core.diag(&contract, "UNKNOWN_REFERENCE", "input.proz", u.line, "", &.{
            .{ .k = "field", .v = "USE" }, .{ .k = "name", .v = u.path }, .{ .k = "kinds", .v = "readable .proz file" },
        }, .{ .level = 1 }));
    }
    decls.addAll(r.decls);
    diags.addAll(r.diags);
    if (level >= 2 and core.countSeverity(diags.items(), "error") == 0) diags.addAll(core.checkDeclarations(decls.items(), &contract));
    var bad = false;
    for (diags.items()) |d| {
        if (std.mem.eql(u8, d.severity, "error") and d.level <= 2) bad = true;
    }
    if (level >= 3 and !bad) {
        if (files) |map| {
            var jobs: core.Vec(Job) = .{};
            for (r.decls) |d| {
                if (!std.mem.eql(u8, d.kind, "PIECE")) continue;
                if (core.strT(d, "FILE")) |one| {
                    const want = clean(one);
                    var found = false;
                    for (map) |e| {
                        if (!std.mem.eql(u8, e.name, want)) continue;
                        jobs.add(.{ .name = e.name, .text = e.text, .piece = d });
                        found = true;
                        break;
                    }
                    if (!found) diags.add(core.diag(&contract, "PIECE_FILE_NOT_FOUND", "input.proz", d.line, d.name, &.{.{ .k = "path", .v = one }}, .{}));
                } else if (core.strT(d, "FILES")) |many| {
                    const pat = clean(many);
                    for (map) |e| {
                        if (globMatch(pat, e.name)) jobs.add(.{ .name = e.name, .text = e.text, .piece = d });
                    }
                }
            }
            for (jobs.items()) |j| {
                var on: usize = 0;
                for (jobs.items()) |k| {
                    if (std.mem.eql(u8, k.name, j.name)) on += 1;
                }
                const found = core.judge(decls.items(), .{ .piece = j.piece.name }, j.text, &contract, level, j.name, &allowMatches);
                // a text two pieces bind is judged twice, and each finding names the piece and the style that raised it
                if (on > 1) for (found) |*x| {
                    if (std.mem.eql(u8, x.file, j.name)) {
                        x.piece = j.piece.name;
                        x.style = core.idv(j.piece, "FOLLOWS") orelse "";
                    }
                };
                diags.addAll(found);
            }
        } else if (text) |t| {
            var pieces: usize = 0;
            for (r.decls) |d| {
                if (!std.mem.eql(u8, d.kind, "PIECE")) continue;
                pieces += 1;
                diags.addAll(core.judge(decls.items(), .{ .piece = d.name }, t, &contract, level, "input.md", null));
            }
            if (pieces == 0) {
                for (r.decls) |d| {
                    if (!std.mem.eql(u8, d.kind, "STYLE")) continue;
                    diags.addAll(core.judge(decls.items(), .{ .style = d.name }, t, &contract, level, "input.md", null));
                    break;
                }
            }
        }
    }
    if (core.crashed) return error.TypeError;
    var kept: core.Vec(core.Diag) = .{};
    for (diags.items()) |d| {
        if (d.level <= level) kept.add(d);
    }
    var w: std.Io.Writer.Allocating = .init(core.gpa);
    try core.jWrite(&w.writer, core.envelope(kept.items()), 0);
    try w.writer.writeAll("\n");
    return w.written();
}
