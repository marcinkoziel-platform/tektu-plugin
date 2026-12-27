# Tektu

Your skills, in every coding agent you use: Claude Code, Codex, GitHub Copilot, Cursor, Antigravity, and OpenCode.

**Without an account**, Tektu finds the skills you already have on this machine and gives them to your other agents. Each stays one folder, yours, and nothing leaves the machine.

**With an account**, you also have a catalog on the web, your other machines, Git repositories and undo. Accounts are at https://tektu.marcinkoziel.ca, and whoever runs it decides who can have one.

## Install

You need Node.js 20 or later. Run the commands for one of your agents in a terminal, then start a new chat.

### Claude Code

```sh
claude plugin marketplace add marcinkoziel-platform/tektu-plugin@main
claude plugin install tektu@tektu
```

### Codex

```sh
codex plugin marketplace add marcinkoziel-platform/tektu-plugin --ref main
codex plugin add tektu@tektu
```

### GitHub Copilot

```sh
copilot plugin marketplace add marcinkoziel-platform/tektu-plugin#main
copilot plugin install tektu@tektu
```

### Cursor (partly supported)

```sh
agent plugin marketplace add https://github.com/marcinkoziel-platform/tektu-plugin --git-ref main
```

Then, in a chat, type `/plugin` and install tektu under Marketplace.

### Antigravity (partly supported)

```sh
agy plugin install https://github.com/marcinkoziel-platform/tektu-plugin/tree/main/open
```

### OpenCode

```sh
opencode plugin add 'github:marcinkoziel-platform/tektu-plugin#main::path:opencode'
```

## Use

Type this in a chat:

| In | To share your skills | To open Tektu with an account |
| --- | --- | --- |
| Claude Code | `/tektu:share` | `/tektu:open` |
| Codex | `$tektu:share` | `$tektu:open` |
| GitHub Copilot | `/tektu:share` | `/tektu:open` |
| Cursor (partly supported) | `/share` | `/open` |
| Antigravity (partly supported) | `/tektu:share` | `/tektu:open` |
| OpenCode | `/tektu:share` | `/tektu:open` |

To end the sharing, type the first one again with the word stop. Partly supported means that no test of ours has run a signed-in chat there.

## Update

Claude Code, Codex and OpenCode update the plugin by themselves. By hand:

- **Claude Code.** In a terminal, run `claude plugin marketplace update tektu`, then `claude plugin update tektu@tektu`.
- **Codex.** In a terminal, run `codex plugin marketplace upgrade tektu`.
- **GitHub Copilot.** In a terminal, run `copilot plugin update tektu@tektu`.
- **Cursor.** Install Tektu's plugin again, as you did the first time.
- **Antigravity.** Install Tektu's plugin again, as you did the first time.
- **OpenCode.** In a terminal, run `opencode plugin update`.

## About this repository

It holds the plugin as it was built. Its source is not published. The licenses of the libraries in it are in each package, in `lib/third-party-licenses.md`.
