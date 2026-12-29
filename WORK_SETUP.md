# Vox with local speech: setup

A modified copy of [Vox](https://github.com/aasis21/vox) (MIT license).

- Speech to text runs in Chrome on this computer. If that isn't available, Vox
  doesn't listen. It never uses the online speech service.
- Replies are spoken by Kokoro, running in Docker at `127.0.0.1:8880`.
- What you said, as text, goes to Copilot, the same as when you type.

**Don't use the one-line installer in README.md.** It installs the original Vox,
which uses online speech.

## You need

Copilot CLI, Node.js, git, Google Chrome and Docker, plus permission to run a
Copilot extension.

## 1. Start Kokoro

Replace `YOUR-PROXY` with the internal path for `ghcr.io` images:

```sh
docker run -d --name kokoro -p 127.0.0.1:8880:8880 \
  YOUR-PROXY/remsky/kokoro-fastapi-cpu:v0.10.0
curl http://127.0.0.1:8880/v1/audio/voices
```

The second command should print a list of voices. It can take a minute.
After a restart, run `docker start kokoro`.

## 2. Install Vox

From this folder:

```sh
bash setup.sh
```

## 3. Start it

1. Open Copilot in a project and run `/experimental on`. Restart Copilot if
   `/vox` doesn't appear.
2. Run `/vox` and allow the microphone.
3. The first time, tap the orb once to download local speech (about 20 seconds).
4. When it says "Tap the orb to talk", tap it and speak. It sends after a
   4-second pause, or when you tap again.

Vox listens again after each answer, and when its window opens. Press **Esc**
before a call or a conversation. Any speech it hears can become a prompt, so
keep Copilot's approval prompts on.

## Problems

| You see | Likely cause |
|---|---|
| `/vox` isn't recognized | Extensions are off or blocked, or Copilot needs a restart |
| Vox can't hear you, or the microphone is blocked (Mac) | Chrome has no microphone access. Turn on **Google Chrome** in **System Settings > Privacy & Security > Microphone**, then quit and reopen Chrome. *(To do: add the exact messages.)* |
| "the local speech download failed" | The network or a Chrome policy blocks the download |
| "Kokoro speech unavailable" | The container isn't running, or is still starting |

## Update or remove

Update: `git pull && bash setup.sh`, then restart Copilot.

Remove: `bash uninstall.sh`, then `docker rm -f kokoro`.
