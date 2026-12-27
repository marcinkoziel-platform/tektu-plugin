#!/usr/bin/env node
// The Tektu CLI for this deployment in OpenCode (generated; do not edit).
process.env.TEKTU_SERVER ||= "https://tektu.marcinkoziel.ca";
process.env.TEKTU_HARNESS ||= "opencode";
process.env.TEKTU_COMMAND = process.argv[1];
import("../lib/tektu.mjs");
