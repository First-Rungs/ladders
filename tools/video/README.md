# Orientation videos: how they are made

Three short, narrated videos: one that welcomes new visitors, and two for people who might help build First Rungs:

| Video | For | Call to action | Shown on |
|---|---|---|---|
| `visitor` | A new visitor | Find a ladder | Homepage, right after the opening section |
| `reviewer` | Anyone who knows a field well | Review a ladder (`/contribute/`) | Homepage ("How every ladder is made"), `/contribute/` |
| `maintainer` | People who have reviewed a ladder | Nominate yourself (`/contribute/nominate/`) | `/contribute/maintain/`, linked from `/contribute/`, `/maintainers/` and the message shown after a review is sent |

The script and storyboard for both are in [docs/VIDEOS.md](../../docs/VIDEOS.md).

## Files

- `video/<name>.json`: the narration, one entry per scene, one line per caption. A line may be `{ "text", "say" }` when the spoken words differ from the caption (web addresses). `"poster"` names the scene the poster comes from: its last half second, or `"poster_at"` seconds into it.
- `video/<name>.html`, `video/stage.css`, `video/timeline.js`: the scenes, drawn at 1920x1080 in the site's look (white, ink, Rung Green, Atkinson Hyperlegible Next, the site's own icons). `data-in="@n"` brings an element in when the scene's nth line starts, so pictures follow the narration.
- `video/assets/`: stills taken from firstrungs.org (the review form).
- `video/<name>.timing.json`: written by the renderer; the site reads it for the transcript and running time.
- `site/public/video/<name>.mp4`, `.vtt`, `.jpg`: written by the renderer; the video (1280x720, H.264 and AAC, about 2 MB), its captions and its poster.

## Rendering

The narration is a synthesized voice (Kokoro, Apache 2.0, voice `af_heart`), so no one's own voice is used and anyone can re-render after a wording change. To use a recorded human voice instead, replace the narration step and keep the rest.

One-time setup (Python 3.10+, ffmpeg, Chrome or Chromium):

```sh
python -m venv .venv && .venv/bin/pip install kokoro-onnx soundfile playwright numpy
mkdir -p ~/.cache/kokoro && cd ~/.cache/kokoro
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl -LO https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

Then, from the repository root:

```sh
.venv/bin/python tools/video/render.py visitor --chrome /usr/bin/google-chrome
.venv/bin/python tools/video/render.py reviewer --chrome /usr/bin/google-chrome
.venv/bin/python tools/video/render.py maintainer --chrome /usr/bin/google-chrome
node site/build.mjs
```

Each render takes about two minutes. Re-render whenever a script, scene or fact in it changes (for example the maintainer path in docs/MAINTAINERS.md), and update docs/VIDEOS.md to match. `npm test` checks that the captions match the scripts.
