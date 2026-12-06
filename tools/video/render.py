"""Render a First Rungs orientation video from video/<name>.json and video/<name>.html.

Narration is synthesized with Kokoro (Apache 2.0) through kokoro-onnx; frames are drawn by headless Chrome
through Playwright, one frame at a time from the deterministic timeline in video/timeline.js; ffmpeg encodes.

Outputs, in site/public/video/: <name>.mp4 (1280x720, H.264 and AAC), <name>.vtt (captions) and <name>.jpg (poster).
It also writes video/<name>.timing.json, so the site can show the transcript without rerunning this script.

Usage (see tools/video/README.md for setup):
  python tools/video/render.py contributor [--model DIR] [--fps 30] [--chrome /usr/bin/google-chrome]
"""
import argparse, asyncio, functools, http.server, json, os, subprocess, sys, threading, wave
import numpy as np

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'site', 'public', 'video')
SR = 24000
LEAD, GAP, TAIL = 0.6, 0.35, 0.9  # seconds: before a scene's first line, between lines, after its last line


def line_parts(line):
    return (line, line) if isinstance(line, str) else (line['text'], line.get('say', line['text']))


def synth(spec, model_dir):
    from kokoro_onnx import Kokoro
    k = Kokoro(os.path.join(model_dir, 'kokoro-v1.0.onnx'), os.path.join(model_dir, 'voices-v1.0.bin'))
    audio, scenes, cues, t = [], [], [], 0.0
    def silence(sec):
        audio.append(np.zeros(int(sec * SR), dtype=np.float32))
    for sc in spec['scenes']:
        start = t
        silence(LEAD); t += LEAD
        marks = []
        for i, line in enumerate(sc['lines']):
            text, say = line_parts(line)
            for word, spoken in spec.get('pronounce', {}).items():
                say = say.replace(word, spoken)
            samples, sr = k.create(say, voice=spec.get('voice', 'af_heart'), speed=spec.get('speed', 1.0), lang='en-us')
            assert sr == SR, sr
            marks.append(round(t - start, 3))
            audio.append(samples.astype(np.float32)); d = len(samples) / SR
            cues.append({'start': round(t, 3), 'end': round(t + d, 3), 'text': text})
            t += d
            pause = TAIL if i == len(sc['lines']) - 1 else GAP
            silence(pause); t += pause
        scenes.append({'id': sc['id'], 'start': round(start, 3), 'end': round(t, 3), 'marks': marks})
    pcm = np.concatenate(audio)
    pcm = pcm / max(1e-6, float(np.max(np.abs(pcm)))) * 0.89
    return (pcm * 32767).astype(np.int16), scenes, cues, t


def vtt_time(s):
    h, rem = divmod(s, 3600); m, sec = divmod(rem, 60)
    return f'{int(h):02d}:{int(m):02d}:{sec:06.3f}'


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    handler = functools.partial(Quiet, directory=ROOT)
    httpd = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


async def frames(name, spec, timing, total, fps, chrome, mp4, wav_path, poster_t):
    from playwright.async_api import async_playwright
    httpd = serve()
    url = f'http://127.0.0.1:{httpd.server_address[1]}/video/{spec["page"]}'
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', str(fps), '-i', '-',
                           '-i', wav_path, '-vf', 'scale=1280:720:flags=lanczos', '-c:v', 'libx264', '-preset', 'slow',
                           '-crf', '27', '-tune', 'stillimage', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '96k',
                           '-shortest', '-movflags', '+faststart', mp4], stdin=subprocess.PIPE)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=chrome) if chrome else await p.chromium.launch()
        pg = await b.new_page(viewport={'width': 1920, 'height': 1080})
        await pg.goto(url); await pg.evaluate('document.fonts.ready')
        await pg.evaluate(f'window.TIMING = {json.dumps({"scenes": timing})}')
        n = int(total * fps) + 1
        for i in range(n):
            await pg.evaluate(f'render({i / fps})')
            ff.stdin.write(await pg.screenshot(type='jpeg', quality=92))
            if i % (fps * 10) == 0:
                print(f'  {name}: {i / fps:.0f}s of {total:.0f}s', flush=True)
        await pg.evaluate(f'render({poster_t})')
        await pg.screenshot(path=os.path.join(OUT, f'{name}-poster-full.jpg'), type='jpeg', quality=90)
        await b.close()
    ff.stdin.close(); ff.wait(); httpd.shutdown()
    if ff.returncode: sys.exit('ffmpeg failed')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('name')
    ap.add_argument('--model', default=os.environ.get('KOKORO_DIR', os.path.expanduser('~/.cache/kokoro')))
    ap.add_argument('--fps', type=int, default=30)
    ap.add_argument('--chrome', default=os.environ.get('CHROME'))
    a = ap.parse_args()
    spec = json.load(open(os.path.join(ROOT, 'video', f'{a.name}.json')))
    os.makedirs(OUT, exist_ok=True)
    print(f'{a.name}: narration'); pcm, timing, cues, total = synth(spec, a.model)
    wav_path = os.path.join(ROOT, 'video', f'.{a.name}.wav')
    with wave.open(wav_path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    with open(os.path.join(OUT, f'{a.name}.vtt'), 'w') as f:
        f.write('WEBVTT\n\n' + '\n'.join(f'{i + 1}\n{vtt_time(c["start"])} --> {vtt_time(c["end"])}\n{c["text"]}\n' for i, c in enumerate(cues)))
    json.dump({'title': spec['title'], 'duration': round(total, 2), 'scenes': timing, 'cues': cues},
              open(os.path.join(ROOT, 'video', f'{a.name}.timing.json'), 'w'), indent=1)
    # Poster: a still from the scene named by "poster" in the script (an informative still, not a button that looks clickable).
    # "poster_at" is seconds into that scene; without it, the poster is the end of the scene.
    ps = next((x for x in timing if x['id'] == spec.get('poster')), timing[-1])
    poster_t = min(ps['start'] + spec['poster_at'], ps['end'] - 0.5) if 'poster_at' in spec else ps['end'] - 0.5
    print(f'{a.name}: frames ({total:.1f}s)')
    asyncio.run(frames(a.name, spec, timing, total, a.fps, a.chrome, os.path.join(OUT, f'{a.name}.mp4'), wav_path, poster_t))
    full = os.path.join(OUT, f'{a.name}-poster-full.jpg')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', full, '-vf', 'scale=1280:720', '-q:v', '4', os.path.join(OUT, f'{a.name}.jpg')], check=True)
    os.remove(full); os.remove(wav_path)
    print(f'{a.name}: done, {os.path.getsize(os.path.join(OUT, a.name + ".mp4")) / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
