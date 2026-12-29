#!/usr/bin/env node
import { s as spawnDetached, m as movedHome, u as usualHome, t as tektuFolderOf, n as nodeReaches, a as spokenNode, C as CLI_NODE_FLOOR, h as hasStartHook, r as refusedOffer, L as LocalServer, b as answerHook } from "./shared.mjs";
import { execFile } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { dirname, join, basename } from "node:path";
import { promisify } from "node:util";
import "node:readline";
import "node:timers/promises";
import "node:url";
import "node:fs";
import "node:os";
import "node:crypto";
const run = promisify(execFile);
const UPDATE = 'exec > "$2" 2>&1; "$1" plugin marketplace update tektu && "$1" plugin update tektu@tektu';
const updateLogPath = (env) => join(tektuFolderOf(env), "logs", "claude-plugin-update.log");
async function installedFromGit(env) {
  const home = movedHome("claude-code", env) ?? usualHome("claude-code", env);
  const path = join(home, "plugins", "known_marketplaces.json");
  try {
    const known = JSON.parse(await readFile(path, "utf8"));
    return ["git", "github"].includes(String(known.tektu?.source?.source));
  } catch (error) {
    if (error.code === "ENOENT")
      return false;
    throw error;
  }
}
async function runningClaude(env) {
  if (process.platform === "win32" || !/^\d+$/u.test(env.CLAUDE_PID ?? ""))
    return void 0;
  const { stdout } = await run("ps", ["-o", "comm=", "-p", String(env.CLAUDE_PID)]);
  const program = stdout.trim();
  return basename(program).startsWith("claude") ? program : void 0;
}
async function startClaudePluginUpdate(env) {
  if (!await installedFromGit(env))
    return false;
  const claude = await runningClaude(env);
  if (claude === void 0)
    return false;
  const log = updateLogPath(env);
  await mkdir(dirname(log), { recursive: true, mode: 448 });
  spawnDetached("/bin/sh", ["-c", UPDATE, "sh", claude, log], env);
  return true;
}
function nodeRefusal(version, path) {
  if (nodeReaches(version, CLI_NODE_FLOOR))
    return void 0;
  return `Node.js ${spokenNode(CLI_NODE_FLOOR)} or later is needed, and this program found ${version} (${path}). Install a later one from https://nodejs.org or make it your default, then close this program and open it again.`;
}
const messageOf = (error) => error instanceof Error ? error.message : String(error);
async function updatePlugin(harness) {
  try {
    if (harness === "claude-code")
      await startClaudePluginUpdate(process.env);
    return [];
  } catch (error) {
    return [`Tektu could not start its plugin's update: ${messageOf(error)}`];
  }
}
async function start(argv) {
  const harness = process.env.TEKTU_HARNESS;
  const hook = argv[0] === "sync" && argv.includes("--hook") && hasStartHook(harness);
  const said = hook ? await updatePlugin(harness) : [];
  let failed = 1;
  try {
    const refusal = nodeRefusal(process.versions.node, process.execPath);
    if (refusal !== void 0)
      throw new Error(refusal);
    const { CliApp } = await import("./commands.mjs");
    const app = new CliApp();
    failed = app.failedExitCode(argv);
    return await app.run(argv, said);
  } catch (error) {
    if (argv[0] === "mcp") {
      const offer = refusedOffer(`Tektu cannot run here: ${messageOf(error)}`);
      await new LocalServer(async () => offer).serve(process.stdin, process.stdout);
      return failed;
    }
    if (!hook) {
      process.stderr.write(`tektu: ${messageOf(error)}
`);
      return failed;
    }
    const why = `Tektu could not sync: ${messageOf(error)}`;
    return answerHook(harness, [...said, why].join("\n"), [why]);
  }
}
process.exitCode = await start(process.argv.slice(2));
