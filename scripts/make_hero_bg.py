"""Renders the seamless looping hero background (src/assets/hero-loop.mp4 + poster).
Needs Pillow, numpy and ffmpeg.  Run from the project root:  python3 scripts/make_hero_bg.py"""
import math, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFilter

W, H, FPS, T = 1280, 720, 30, 12          # 12 s loop
OUT = 'src/assets'
rng = np.random.default_rng(11)
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
u, v = xx / W, yy / H
base_col = np.array((5, 22, 41), np.float32)
COB, SKY = np.array((0, 102, 255), np.float32), np.array((140, 188, 255), np.float32)

# light pool at top right + soft diagonal beams
pool = np.clip(1 - np.hypot((u - .78) / .55, (v - .1) / .7), 0, 1) ** 1.8
RIBBONS = [  # (base y, amplitude, spatial freq, phase offset, time harmonic, width, strength)
    (.68, .10, 1.1, 0.0, 1, .018, 1.0), (.74, .08, 1.6, 1.3, 1, .012, .8), (.62, .12, .8, 2.4, 2, .025, .7),
    (.82, .07, 2.1, 3.7, 1, .010, .6), (.56, .06, 1.4, 5.0, 2, .014, .5),
]
parts = [(rng.random(), rng.random(), rng.uniform(.4, 1.6), int(rng.integers(1, 4)), rng.random() * 6.28) for _ in range(140)]

def frame(n):
    ph = 2 * math.pi * n / (FPS * T)
    img = base_col + pool[..., None] * (np.array((18, 70, 140), np.float32) - base_col)
    glow = np.zeros((H, W), np.float32)
    for by, amp, fr, off, hm, wd, st in RIBBONS:
        y = by + amp * np.sin(2 * math.pi * fr * u + off + hm * ph) * (.6 + .4 * np.sin(2 * math.pi * u * .5 + ph))
        d = (v - y)
        thick = wd * (1.0 + .6 * np.sin(2 * math.pi * u * 1.2 + off - ph))
        core = np.exp(-(d / (thick * .35)) ** 2)
        halo = np.exp(-(d / (thick * 3.2)) ** 2) * .35
        fade = np.clip(np.sin(math.pi * u) * 1.2, 0, 1)
        glow += (core * 1.1 + halo) * st * fade
    mix = np.clip(glow, 0, 1.6)[..., None]
    col = COB + np.clip(glow - .6, 0, 1)[..., None] * (SKY - COB)
    img = img + mix * col * .85
    layer = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(layer)
    for x0, y0, s, k, p in parts:               # drifting dust, loops exactly
        x = (x0 + math.sin(ph * k + p) * .01) * W
        y = ((y0 - s * k * n / (FPS * T)) % 1) * H
        a = (.35 + .65 * (.5 + .5 * math.sin(ph * 2 + p))) * (1 - abs(y / H - .5) * .9)
        r = 1.2 + s
        c = tuple(int(c * a) for c in (200, 225, 255))
        d.ellipse([x - r, y - r, x + r, y + r], fill=c)
    img = img + np.asarray(layer, np.float32) * .9
    small = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).resize((W // 6, H // 6)).filter(ImageFilter.GaussianBlur(5)).resize((W, H), Image.BICUBIC)
    img = img + np.asarray(small, np.float32) * .55
    img = img * (1 - .38 * np.clip(np.hypot(u - .5, (v - .5) * .9) * 1.15, 0, 1) ** 2)[..., None]   # vignette
    img += rng.normal(0, 1.1, (H, W, 1)).astype(np.float32)                                        # dither against banding
    return np.clip(img, 0, 255).astype(np.uint8)

if __name__ == '__main__':
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', f'{OUT}/hero-loop.mp4'], stdin=subprocess.PIPE)
    for n in range(FPS * T):
        p.stdin.write(frame(n).tobytes())
    p.stdin.close(); assert p.wait() == 0
    Image.fromarray(frame(60)).save(f'{OUT}/hero-poster.jpg', quality=82)
