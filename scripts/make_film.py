"""Renders the Threatitect threat film (MP4 + poster). All artwork is drawn here; no stock media.

Needs: Python with Pillow and numpy, ffmpeg, and the Montserrat variable font.
Run from the project root:  FONT=/path/to/Montserrat[wght].ttf python3 scripts/make_film.py
"""
import math, os, random, subprocess, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1280, 720, 30
OUT = 'src/assets'
FONT = os.environ.get('FONT', '/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf')
NAVY, DEEP, COBALT = (10, 37, 64), (5, 22, 41), (0, 102, 255)
SLATE, ICE, WHITE, SKY = (51, 65, 85), (241, 245, 249), (255, 255, 255), (127, 176, 255)

_fonts = {}
def font(size, weight=500):
    if (size, weight) not in _fonts:
        f = ImageFont.truetype(FONT, size)
        f.set_variation_by_axes([weight])
        _fonts[size, weight] = f
    return _fonts[size, weight]

def clamp(v): return max(0.0, min(1.0, v))
def ease(v): v = clamp(v); return 1 - (1 - v) ** 3
def rgba(c, a=1.0): return (*c, int(255 * clamp(a)))

def text(d, x, y, s, size, color=WHITE, a=1.0, weight=500, anchor='la'):
    d.text((x, y), s, font=font(size, weight), fill=rgba(color, a), anchor=anchor)

# Background: navy with a soft cobalt light, drawn once.
yy, xx = np.mgrid[0:H, 0:W]
glow = np.clip(1 - np.hypot((xx - W * .68) / (W * .7), (yy - H * .42) / (H * .85)), 0, 1)[..., None] ** 1.6
BG = Image.fromarray((np.array(DEEP) + glow * (np.array((14, 55, 112)) - np.array(DEEP))).astype(np.uint8)).convert('RGBA')

def backdrop(t):
    img = BG.copy()
    layer = Image.new('RGBA', (W, H))
    d = ImageDraw.Draw(layer)
    hz = 430
    for i in range(-14, 15):                       # perspective floor
        d.line([(W / 2 + i * 22, hz), (W / 2 + i * 190, H)], fill=rgba(SKY, .10))
    for k in range(11):
        p = ((k + t * .35) % 11) / 11
        d.line([(0, hz + p * p * 300), (W, hz + p * p * 300)], fill=rgba(SKY, .14 * p))
    img.alpha_composite(layer)
    return img

def mark(d, cx, cy, size, a=1.0, spread=0.0, main=WHITE):
    """The Threatitect mark, centred on (cx, cy); spread > 0 pulls the three pieces apart."""
    k = size / 849
    def poly(pts, color, dx=0, dy=0):
        d.polygon([(cx + (x - 838.5) * k + dx, cy + (y - 240) * k + dy) for x, y in pts], fill=rgba(color, a))
    s = spread * size
    poly([(414, 14), (904, 14), (996, 119), (996, 333), (863, 466), (863, 155), (849, 128), (519, 128)], main, -s, 0)
    poly([(570, 186), (740, 186), (749, 195), (749, 371)], main, 0, s)
    poly([(993, 14), (1263, 14), (1128, 158)], COBALT, s * .6, -s)

def heading(d, t, title, sub):
    a = ease(t / .7)
    d.rectangle([80, 208, 80 + 56 * a, 214], fill=rgba(COBALT))
    y = 244 + (1 - a) * 24
    for i, line in enumerate(title.split('\n')):
        text(d, 80, y + i * 60, line, 48, a=a, weight=700)
    n = title.count('\n') + 1
    for i, line in enumerate(sub.split('\n')):
        text(d, 80, y + n * 60 + 18 + i * 36, line, 24, SKY, ease((t - .5) / .7))
    text(d, 80, 668, 'Illustrative scenario', 16, SKY, .7)

def panel(d, x, y, w, h, title):
    d.rounded_rectangle([x, y, x + w, y + h], 18, fill=rgba(WHITE))
    d.rounded_rectangle([x, y, x + w, y + 52], 18, fill=rgba(ICE))
    d.rectangle([x, y + 30, x + w, y + 52], fill=rgba(ICE))
    for i in range(3):
        d.ellipse([x + 20 + i * 20, y + 21, x + 30 + i * 20, y + 31], fill=rgba(SLATE, .35))
    text(d, x + 96, y + 26, title, 17, SLATE, weight=600, anchor='lm')

def cursor(d, x, y):
    pts = [(0, 0), (0, 30), (8, 23), (14, 36), (20, 33), (14, 21), (24, 21)]
    d.polygon([(x + a, y + b) for a, b in pts], fill=rgba(NAVY), outline=rgba(WHITE))

# ---- scenes -------------------------------------------------------------
def s_open(d, t, dur):
    a = ease(t / 1.2)
    mark(d, W / 2, 250, 150, a, spread=(1 - ease(t / 1.6)) * .8)
    text(d, W / 2, 420, 'Every attack has a first moment.', 46, a=ease((t - .8) / .8), weight=700, anchor='mm')
    text(d, W / 2, 482, 'It often looks completely ordinary.', 26, SKY, ease((t - 1.6) / .8), anchor='mm')

def s_phish(d, t, dur):
    heading(d, t, 'One email.\nOne click.', 'Phishing copies the brands\nand people you trust.')
    x = 610 + (1 - ease(t / .8)) * 140
    panel(d, x, 130, 590, 430, 'Inbox')
    text(d, x + 36, 212, 'Your account will be locked today', 23, NAVY, weight=700)
    text(d, x + 36, 252, 'From: security@yourbank-verify.example', 17, SLATE)
    for i, s in enumerate(['Dear customer,', 'We noticed unusual activity. Confirm your', 'password within 30 minutes to keep access.']):
        text(d, x + 36, 304 + i * 30, s, 19, SLATE)
    clicked = t > 3.0
    d.rounded_rectangle([x + 36, 420, x + 296, 478], 10, fill=rgba(NAVY if clicked else COBALT))
    text(d, x + 166, 449, 'Verify account', 20, anchor='mm', weight=700)
    p = ease((t - 1.4) / 1.5)
    cursor(d, x + 480 - 300 * p, 540 - 92 * p)
    if clicked:
        r = (t - 3.0) * 90
        d.ellipse([x + 180 - r, 448 - r, x + 180 + r, 448 + r], outline=rgba(COBALT, 1 - (t - 3.0)), width=4)
        text(d, x + 36, 516, 'Fake sign-in page opens', 19, COBALT, ease((t - 3.2) / .4), 700)

def s_login(d, t, dur):
    heading(d, t, 'The password\nis now theirs.', 'A stolen login lets an intruder\nwalk in through the front door.')
    panel(d, 640, 130, 540, 430, 'Sign in')
    for i, (label, value, start) in enumerate([('Email', 'priya@company.example', .4), ('Password', '•' * 12, 1.4)]):
        y = 222 + i * 104
        text(d, 690, y, label, 17, SLATE, weight=600)
        d.rounded_rectangle([690, y + 28, 1130, y + 80], 9, outline=rgba(SLATE, .4), width=2)
        text(d, 710, y + 54, value[:int(max(0, t - start) * 22)], 20, NAVY, anchor='lm')
    a = ease((t - 2.6) / .5)
    if a:
        y = 450 + (1 - a) * 30
        d.rounded_rectangle([690, y, 1130, y + 84], 12, fill=rgba(NAVY, a))
        text(d, 714, y + 18, 'New sign-in, unknown device', 20, a=a, weight=700)
        text(d, 714, y + 50, '2:14 AM, from a location never seen before', 15, SKY, a)

def s_ransom(d, t, dur):
    heading(d, t, 'Files locked.\nWork stops.', 'Ransomware encrypts data\nand demands payment.')
    names = ['Invoices', 'Payroll', 'Clients', 'Orders', 'Designs', 'Contracts', 'Reports', 'Backups', 'Email', 'Projects', 'HR', 'Finance']
    order = [5, 1, 8, 0, 10, 3, 6, 11, 2, 9, 4, 7]
    for i, name in enumerate(names):
        x, y = 640 + (i % 3) * 190, 100 + (i // 3) * 130
        locked = t > 1.2 + order[i] * .22
        a = ease((t - i * .04) / .5)
        d.rounded_rectangle([x, y, x + 170, y + 112], 14, fill=rgba(COBALT if locked else WHITE, a))
        ink = WHITE if locked else NAVY
        if locked:
            d.arc([x + 70, y + 16, x + 100, y + 52], 180, 360, fill=rgba(WHITE, a), width=5)
            d.rounded_rectangle([x + 62, y + 35, x + 108, y + 68], 6, fill=rgba(WHITE, a))
        else:
            d.polygon([(x + 62, y + 24), (x + 80, y + 24), (x + 87, y + 32), (x + 108, y + 32), (x + 108, y + 66), (x + 62, y + 66)], fill=rgba(SKY, a))
        text(d, x + 85, y + 90, name, 17, ink, a, 600, 'mm')

def s_dark(d, t, dur):
    heading(d, t, 'Your data,\nlisted for sale.', 'Leaks often surface where\nnobody in the company looks.')
    rnd = random.Random(7)
    kinds = ['employee logins', 'customer records', 'source code', 'card details', 'admin access', 'internal files']
    for i in range(18):
        y = 90 + ((i * 62 - t * 42) % 560)
        a = min(1, (y - 90) / 80, (650 - y) / 80) * ease(t / .8)
        hit = i % 5 == 2
        d.rounded_rectangle([640, y, 1190, y + 48], 8, fill=rgba(COBALT if hit else NAVY, a * (1 if hit else .9)), outline=rgba(SKY, a * .3))
        text(d, 662, y + 24, f'{kinds[i % 6]}', 18, a=a, anchor='lm', weight=600)
        text(d, 1168, y + 24, ''.join(rnd.choice('0123456789abcdef') for _ in range(4)) + '••••••', 18, SKY if not hit else WHITE, a, anchor='rm')

def s_turn(d, t, dur):
    p = ease(t / 1.1)
    for i in range(3):
        r = 150 + i * 70 + (t * 40 % 70)
        d.ellipse([W / 2 - r, 265 - r, W / 2 + r, 265 + r], outline=rgba(SKY, .22 - i * .05), width=2)
    mark(d, W / 2, 255, 210, p, spread=(1 - p) * .9)
    text(d, W / 2, 470, 'Find the weak point before they do.', 46, a=ease((t - .9) / .7), weight=700, anchor='mm')
    text(d, W / 2, 532, 'Offensive minds. Safer tomorrows.', 26, SKY, ease((t - 1.6) / .7), anchor='mm')

SERVICES = [
    ('VAPT', 'We test your apps, APIs and\nnetwork the way attackers would.'),
    ('24/7 SOC monitoring', 'Unusual sign-ins get seen\nand escalated, day or night.'),
    ('Darkweb intelligence', 'Know when your logins or\ndata appear where they should not.'),
    ('Secure development', 'Software built with threat\nmodelling and code review.'),
    ('ISO 27001 and SOC 2', 'Policies, controls and evidence\nready for your auditor.'),
    ('Virtual CISO', 'Senior security leadership\nand a clear roadmap.'),
]

def s_services(d, t, dur):
    text(d, 80, 78, 'How Threatitect helps', 44, a=ease(t / .6), weight=700)
    for i, (name, body) in enumerate(SERVICES):
        a = ease((t - .4 - i * .55) / .6)
        x, y = 80 + (i % 3) * 382, 180 + (i // 3) * 224 + (1 - a) * 30
        d.rounded_rectangle([x, y, x + 356, y + 196], 16, fill=rgba(WHITE, a))
        d.rectangle([x + 28, y + 30, x + 76, y + 36], fill=rgba(COBALT, a))
        text(d, x + 28, y + 62, name, 23, NAVY, a, 700)
        for j, line in enumerate(body.split('\n')):
            text(d, x + 28, y + 112 + j * 28, line, 16, SLATE, a)

def s_end(d, t, dur):
    a = ease(t / .9)
    mark(d, W / 2, 230, 170, a)
    f = font(58, 700); gap = 14
    letters = 'THREATITECT'
    total = sum(f.getlength(c) + gap for c in letters) - gap
    x = W / 2 - total / 2
    for i, c in enumerate(letters):
        text(d, x, 372, c, 58, SKY if i >= 6 else WHITE, ease((t - .3 - i * .05) / .5), 700)
        x += f.getlength(c) + gap
    text(d, W / 2, 490, 'Build security. Understand risk. Stay ahead.', 26, a=ease((t - 1.2) / .7), anchor='mm')

SCENES = [(s_open, 4.5), (s_phish, 6), (s_login, 5.5), (s_ransom, 5.5), (s_dark, 5.5), (s_turn, 4.5), (s_services, 7.5), (s_end, 4.5)]
TOTAL = sum(d for _, d in SCENES)

def frame(n):
    t, start = n / FPS, 0
    for fn, dur in SCENES:
        if t < start + dur or fn is s_end:
            break
        start += dur
    local = t - start
    img = backdrop(t)
    layer = Image.new('RGBA', (W, H))
    fn(ImageDraw.Draw(layer), local, dur)
    fade = min(1, local / .35, (dur - local) / .35) if fn is not s_end else min(1, local / .35)
    layer.putalpha(layer.getchannel('A').point(lambda v: int(v * clamp(fade))))
    img.alpha_composite(layer)
    ImageDraw.Draw(img).rectangle([0, H - 4, W * t / TOTAL, H], fill=COBALT)
    return img.convert('RGB')

def soundtrack(path):
    """An original low ambient score: a slow pad with a soft hit on each scene change."""
    sr = 44100
    t = np.arange(int(sr * TOTAL)) / sr
    pad = sum(np.sin(2 * np.pi * f * t + p) * g for f, g, p in [(55, .5, 0), (82.4, .25, 1), (110.3, .18, 2), (164.8, .07, 3)])
    pad *= .7 + .3 * np.sin(2 * np.pi * t / 8)
    start = 0
    for _, dur in SCENES:
        u = t - start
        m = (u >= 0) & (u < 1.6)
        pad[m] += np.sin(2 * np.pi * (70 * u[m] - 12 * u[m] ** 2)) * np.exp(-3.2 * u[m]) * np.minimum(1, u[m] / .01) * .9
        start += dur
    pad *= np.minimum(1, t / 2) * np.minimum(1, (TOTAL - t) / 3)
    pcm = (pad / np.abs(pad).max() * .5 * 32767).astype(np.int16)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    soundtrack('/tmp/film.wav')
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-i', '/tmp/film.wav', '-c:v', 'libx264', '-preset', 'slow', '-crf', '24', '-pix_fmt', 'yuv420p',
                          '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', f'{OUT}/threat-film.mp4'], stdin=subprocess.PIPE)
    for n in range(int(TOTAL * FPS)):
        p.stdin.write(frame(n).tobytes())
    p.stdin.close()
    assert p.wait() == 0
    frame(int((sum(d for _, d in SCENES[:5]) + 3) * FPS)).save(f'{OUT}/threat-film-poster.jpg', quality=88)
