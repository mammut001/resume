# Executor: `pipishrimp relay`

One command that runs other coding agents in turn (`agy`, `cursor-agent`, `claude`, `grok`), checks the result with
your command after every stage, and hands a failure or a used-up plan to the next agent. The agents use their own
logins; relay needs no API key. Needs pipishrimp 0.1.14 or later.

## Set up (once)
```bash
brew tap mammut001/tap && brew trust mammut001/tap && brew install pipishrimp
```
Then `pipishrimp agents` lists the agents installed here. Each must be signed in already. Build `--chain` only from those.

## Launch
```bash
cd <worktree> && pipishrimp relay - --chain <agent>,<another agent> --repair 2 --stage-timeout 2400 \
  --accept '<command that exits 0 only when the work is right>' < <prompt.md> > <log> 2>&1; echo "relay exit=$?" >> <log>
```
- relay starts from the **last commit** of the worktree and works on its own branch `relay/<id>` in its own directory.
  So the prompt differs from SKILL.md step 2: no worktree path or branch, and **"do not commit, work only in the
  current directory"** (relay commits).
- Pick a model with `agent:model`, for example `claude:<model>`. A bare `claude` can fail with "issue with the selected model".
- `--accept` runs once before any agent. If it already passes, it proves nothing: add something only the finished task
  makes true. relay commits first, so `git status` is clean in it; compare with `HEAD~1`.
- `--accept-timeout` is 600 s by default; raise it for slow builds.
- `--link node_modules` (or `.venv`) links untracked dependencies into the new worktree. The agent works on the real copy.
- `--wait-for-limit 6h` waits for the reset when every agent is out of usage.

## Check on another machine (optional)
When this machine cannot build the project, add `--accept-host <ssh host>:<path of a checkout or bare repo there>`.
ssh must work without a password prompt. relay checks in `<path>-relay-check` beside it and never touches the checkout.
The shell there is not a login shell: start with, for example, `. ~/.cargo/env &&`.

## Continue
Review `git diff <base>..relay/<id>`, then `git merge --ff-only relay/<id>` in the worktree and run relay again with a
prompt that holds only the remaining fixes.

## Liveness
`pipishrimp relay-status` shows the agent, its current action, how long it has been quiet and the files changed.
A silent agent is stopped after 10 minutes (`--idle-timeout`).

## Tests
Put the build and the fast tests into `--accept`; failures go back to the writer (`--repair`). The supervisor still
runs the full suite.

## Known failures
- `Accepted, but check these first:` means not accepted yet: read every line of it.
- `out of usage`: the work may be incomplete. The next agent goes on, or relay exits 1.
- `acceptance: UNAVAILABLE`: the remote machine, not the agent. The branch is kept.
- `pipishrimp relay-log last` shows the end of each log. `pipishrimp relay-clean` previews worktrees older than 3 days, `--yes` removes them.
- Full reference: `pipishrimp skill show`.
