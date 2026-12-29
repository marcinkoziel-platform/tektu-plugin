// Tektu's plugin for OpenCode (generated; do not edit).
import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const start = fileURLToPath(new URL("bin/tektu.mjs", import.meta.url));
const commands = [
  {
    "name": "tektu:open",
    "description": "Open your Tektu catalog. It also brings this machine up to date, or signs it in.",
    "text": "Call `tektu_open` on the `tektu` MCP server.\nThen tell me in one or two sentences what it answered, with any address and any code in it word for word. Do nothing else.\n\nIf you have no such tool, tell me that Tektu's program did not start in this chat, and that you\ncannot see why. Add that a new chat starts it again, and that it needs Node.js 20 or later.\n"
  },
  {
    "name": "tektu:share",
    "description": "Have your own skills in every harness on this machine, without an account. Say stop to end it.",
    "text": "Call `tektu_share` on the `tektu` MCP server, with `stop` only if I ask to stop.\nThen tell me in one or two sentences what it answered, with any address and any code in it word for word. Do nothing else.\n\nIf you have no such tool, tell me that Tektu's program did not start in this chat, and that you\ncannot see why. Add that a new chat starts it again, and that it needs Node.js 20 or later.\n"
  },
  {
    "name": "tektu:use",
    "description": "Use an item that is on in this project or chat, by its name, or see what is on here.",
    "text": "Call `tektu_use` on the `tektu` MCP server, with the name that I give, if any.\nThen follow what it says. If it lists items instead, show me the list and ask me which one.\n\nIf you have no such tool, tell me that Tektu's program did not start in this chat, and that you\ncannot see why. Add that a new chat starts it again, and that it needs Node.js 20 or later.\n"
  }
];
// Direct, and not through OpenCode's Code Mode, so a model sees each tool by the name Tektu says.
const server = { type: "local", command: ["node", start, "mcp"], codemode: false };
const run = promisify(execFile);
const started = new Set();
let hides = false;

/** Whether a skill is one that Tektu wrote for another harness: OpenCode's are in its own folder. */
const isAnothers = ({ path }) => /[\\/]\.(claude|agents)[\\/]skills[\\/]tektu-/.test(path);

/** From now on, leave out what Tektu wrote for others. As the plugin is set up, no folder is read yet. */
async function hideAnothers(ctx) {
  if (hides) return;
  hides = true;
  await ctx.skill.transform((skills) => {
    for (const skill of skills.list().filter(isAnothers)) skills.remove(skill.id);
  });
  await ctx.skill.reload();
}

/** Sync this machine as a session starts, and answer with what its model should read. */
async function atStart(ctx, sessionID) {
  try {
    const { location, parentID } = await ctx.session.get({ sessionID });
    // A subagent's session is part of one that synced.
    if (parentID !== undefined) return "";
    await hideAnothers(ctx);
    const running = run("node", [start, "sync", "--hook"], {
      timeout: 60000,
      windowsHide: true,
    });
    running.child.stdin.end(JSON.stringify({ session_id: sessionID, cwd: location.directory }));
    return JSON.parse((await running).stdout).additionalContext;
  } catch (error) {
    return `Tektu could not sync: ${error.message}`;
  }
}

export default {
  id: "tektu",
  async setup(ctx) {
    await ctx.mcp.transform((servers) => servers.set("tektu", server));
    await ctx.command.transform((editor) => {
      for (const { name, description, text } of commands) {
        editor.add({
          name,
          description,
          // What the person typed after the command's name.
          execute: ({ sessionID, delivery, prompt }) =>
            ctx.session.prompt({ sessionID, delivery, text: `${text}\n${prompt.text}`.trimEnd() }),
        });
      }
    });
    // It has no hook for a session's start; its first message comes before anything else in it.
    await ctx.session.hook("prompt", async ({ sessionID }) => {
      if (started.has(sessionID)) return;
      started.add(sessionID);
      const value = await atStart(ctx, sessionID);
      if (value === "") return;
      await ctx.session.instructions.entry.put({ sessionID, key: "tektu", value });
    });
  },
};
