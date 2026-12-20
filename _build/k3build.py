# Сборка редизайна 3: rd-src (theme=1) -> k3site (/kvadro93-redesign3/) + слой k3.css/k3.js
import os, re, json, shutil, glob, html
SRC = '/workspace/work/rd-src'
OUT = '/workspace/work/k3site'
DEV = '/workspace/work/k3dev'
P = '/kvadro93-redesign3'

if os.path.exists(OUT):
    shutil.rmtree(OUT)
shutil.copytree(SRC, OUT, ignore=shutil.ignore_patterns('.git'))

# 1) префикс путей
for d, ds, fs in os.walk(OUT):
    for f in fs:
        if not f.endswith(('.html', '.css', '.js', '.json', '.md', '.xml', '.txt')):
            continue
        fp = os.path.join(d, f)
        s = open(fp, encoding='utf-8', errors='surrogateescape').read()
        if 'kvadro93-redesign' not in s:
            continue
        s2 = re.sub(r'/kvadro93-redesign(?![0-9A-Za-z_-])', P, s)
        if s2 != s:
            open(fp, 'w', encoding='utf-8', errors='surrogateescape').write(s2)

# 2) redesign.js: вариант 1 навсегда, без переключателя, без мозаики и прозрачной шапки
rj = os.path.join(OUT, 'js/redesign.js')
s = open(rj, encoding='utf-8').read()
s = s.replace("t=m?m[1]:(localStorage.getItem('rdTheme')||'1');", "t='1'; /* k3: вариант 1 зафиксирован */")
s = s.replace("if(m) localStorage.setItem('rdTheme',t);", "try{localStorage.removeItem('rdTheme')}catch(e){}")
s = s.replace("function addSw(){ if(!sw.parentNode) document.body.appendChild(sw); }", "function addSw(){ /* k3: переключатель вариантов убран */ }")
s = s.replace("g.classList.add('rd-mosaic','rd-mosaic--'+Math.min(n,5));", "return; /* k3: мозаика отключена — сетка по 4 из k3.css */")
s = s.replace("  b.classList.add('rd-overlay');", "  return; /* k3: шапка всегда сплошная, как в магазине */")
s = s.replace("https://t.me/Kvadro093", "https://t.me/kvadro93")
open(rj, 'w', encoding='utf-8').write(s)
# темы 2/3 больше не нужны
for f in ('css/theme-v2.css', 'css/theme-v3.css'):
    try: os.remove(os.path.join(OUT, f))
    except FileNotFoundError: pass

# 3) слой k3
shutil.copy(os.path.join(DEV, 'k3.css'), os.path.join(OUT, 'css/k3.css'))
shutil.copy(os.path.join(DEV, 'k3.js'), os.path.join(OUT, 'js/k3.js'))
for f in os.listdir(os.path.join(DEV, 'fonts')):
    shutil.copy(os.path.join(DEV, 'fonts', f), os.path.join(OUT, 'fonts', f))
VER = open(os.path.join(DEV, 'VERSION')).read().strip()

TEL = '+7 989 293-00-93'
TG = 'https://t.me/kvadro93'
MAX = 'https://max.ru/u/f9LHodD0cOKVnJrbNaiBYKaSkGXD50Hrnkpy2an6lYyEIKZ19aJoTVMYNNI'
SPRITE = open(os.path.join(DEV, 'sprite.svg')).read().strip()

def cset(mod, lead_href):
    return (f'<div class="k3-cset k3-cset--{mod}">'
            f'<a class="k3-cbtn k3-cbtn--tel" href="tel:+79892930093"><svg aria-hidden="true"><use href="#k3-i-phone"/></svg><span>{TEL}</span></a>'
            f'<a class="k3-cbtn k3-cbtn--tg" href="{TG}" target="_blank" rel="noopener" aria-label="Telegram"><svg aria-hidden="true"><use href="#k3-i-tg"/></svg><span>Telegram</span></a>'
            f'<a class="k3-cbtn k3-cbtn--max" href="{MAX}" target="_blank" rel="noopener" aria-label="MAX"><svg aria-hidden="true"><use href="#k3-i-max"/></svg><span>MAX</span></a>'
            f'<a class="k3-cbtn k3-cbtn--lead" href="{lead_href}"><svg aria-hidden="true"><use href="#k3-i-lead"/></svg><span>Оставить заявку</span></a>'
            '</div>')

TICK_ITEMS = ['Драйв-парк КВАДРО93 · Геленджик', 'Квадроциклы', 'Квадро-ГИГАНТЫ', 'Эндуро', 'Конные прогулки',
              'Джиппинг', 'Морские прогулки', 'Электробайки', 'Кафе', TEL]

def ticker():
    one = ''.join(f'<span>{t}</span><i>/</i>' for t in TICK_ITEMS)
    return (f'<div class="k3-ticker" aria-hidden="true"><div class="k3-ticker__track">{one}{one}{one}</div></div>')

NAV = [('routes/', 'Квадроциклы'), ('vezdehod-amfibiya-sokol/', 'Квадро-ГИГАНТЫ'), ('enduro-prokat/', 'Эндуро'),
       ('konnye-progulki/', 'Конные прогулки'), ('dzhipping/', 'Джиппинг'), ('kafe/', 'Кафе'), ('contacts/', 'Контакты')]

def header(rel, lead_href):
    cur = '/' + rel
    lis = ''
    for href, t in NAV:
        on = ' class="is-on"' if cur.startswith('/' + href) else ''
        lis += f'<li><a href="{P}/{href}"{on}>{t}</a></li>'
    return (ticker() +
            '<div class="k3-head" id="k3-head"><div class="k3-head__in">'
            f'<a class="k3-logo" href="{P}/" aria-label="Квадро93 — на главную"><img class="k3-logo__img" src="https://kvadro93.ru/images/new-logo-white.png?v=2024" alt="Квадро93" width="200" height="159"></a>'
            f'<nav class="k3-nav" aria-label="Основное меню"><ul>{lis}</ul></nav>'
            '<div class="k3-head__acts">' + cset('head', lead_href) +
            '<button type="button" class="k3-burger" id="k3-burger" aria-controls="aside" aria-expanded="false"><span class="k3-burger__ico" aria-hidden="true"><i></i><i></i><i></i></span><span class="k3-burger__t">Меню</span></button>'
            '</div></div></div>')

def faq_section(qas, lead_href):
    items = ''
    for q, a in qas:
        items += (f'<details><summary>{html.escape(q)}<i aria-hidden="true"></i></summary>'
                  f'<div>{a}</div></details>')
    return ('<section class="k3-faq" id="k3-faq"><div class="k3-wrap"><div class="k3-faq__grid">'
            '<div class="k3-faq__side"><div class="k3-sechead"><span class="k3-num" aria-hidden="true"></span><div><p class="k3-kicker">Вопросы</p><h2 class="k3-h2">Частые вопросы</h2></div></div>'
            '<p class="k3-faq__ask">Не нашли ответ? Спросите нас напрямую:</p>' + cset('faq', lead_href) + '</div>'
            f'<div class="k3-faq__list">{items}</div></div></div></section>')

def faq_from_ld(s):
    out = []
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            d = json.loads(m.group(1))
        except Exception:
            continue
        for x in (d if isinstance(d, list) else [d]):
            if isinstance(x, dict) and x.get('@type') == 'FAQPage':
                for q in x.get('mainEntity', []):
                    a = q.get('acceptedAnswer', {}).get('text', '')
                    out.append((q.get('name', '').strip(), html.escape(a.strip())))
    return [qa for qa in out if qa[0] and qa[1]]

def faq_from_details(s, cls):
    i = s.find(f'class="{cls}"')
    if i < 0: return []
    seg = s[i:i + 60000]
    end = seg.find('</div>')
    seg = seg[:end] if end > 0 else seg
    out = []
    for m in re.finditer(r'<details>\s*<summary>(.*?)</summary>(.*?)</details>', seg, re.S):
        q = re.sub(r'<[^>]+>', '', m.group(1)).strip()
        a = m.group(2).strip()
        if a.startswith('<p>') and a.endswith('</p>') and a.count('<p>') == 1:
            a = a[3:-4]
        out.append((html.unescape(q), a))
    return out

# FAQ для главной — из гида «Квадроциклы в Геленджике» (тексты уже есть на сайте)
gid = open(os.path.join(OUT, 'kvadrocikly-v-gelendzhike-gid/index.html'), encoding='utf-8').read()
HOME_FAQ = faq_from_details(gid, 'faq')
pick = ['Нужны ли права', 'Какой маршрут выбрать новичку', 'Можно ли ехать на квадроцикле вдвоём', 'Можно ли взять ребёнка',
        'Работаете ли вы зимой', 'Что будет, если пойдёт дождь', 'Где поесть после поездки', 'Где находится драйв-парк']
HOME_FAQ = [qa for p_ in pick for qa in HOME_FAQ if qa[0].startswith(p_)]

FOOT_ADDR = 'Геленджик, пос. Светлый ул. Шоссейная д. 45Б'

stats = {'pages': 0, 'faq_injected': 0, 'faq_home': 0}
for fp in glob.glob(OUT + '/**/*.html', recursive=True):
    s = open(fp, encoding='utf-8', errors='surrogateescape').read()
    if 'class="site-header' not in s:
        continue
    rel = os.path.relpath(os.path.dirname(fp), OUT).replace('\\', '/')
    rel = '' if rel == '.' else rel + '/'
    has_fb = 'id="feedback"' in s
    lead = '#feedback' if has_fb else f'{P}/contacts/'
    # html-класс
    s = re.sub(r'<html lang="ru"(?![^>]*k3)', '<html lang="ru" class="k3"', s, count=1)
    # css после redesign.css
    s = re.sub(r'(<link rel="stylesheet" href="' + P + r'/css/redesign\.css[^"]*">)',
               r'\1\n<link rel="stylesheet" href="' + P + '/css/k3.css?v=' + VER + '">', s, count=1)
    # js после redesign.js
    s = re.sub(r'(<script src="' + P + r'/js/redesign\.js[^"]*"></script>)',
               r'\1\n<script src="' + P + '/js/k3.js?v=' + VER + '" defer></script>', s, count=1)
    # шапка: новая разметка перед старой (старая остаётся скрытой ради скриптов)
    s = s.replace('<header class="site-header', SPRITE + header(rel, lead) + '\n<header class="site-header', 1)
    # подвал: блок «Связаться» + знак КВАДРО93
    fc = ('<div class="k3-fcontact"><p class="k3-foot__t">Связаться</p>'
          '<a class="k3-foot__tel" href="tel:+79892930093">' + TEL + '</a>' + cset('foot', lead) +
          '<p class="k3-foot__addr"><svg aria-hidden="true"><use href="#k3-i-pin"/></svg><a href="https://clck.ru/35UyMf" target="_blank" rel="noopener">' + FOOT_ADDR + '</a></p></div>')
    s = re.sub(r'(<div class="site-footer__widget widget">\s*<div class="widget__body">)', fc + r'\1', s, count=1)
    s, nfm = re.subn(r'<!-- ===== НОВЫЕ СТРОКИ В ФУТЕРЕ ===== -->\s*<div style="', '<div class="k3-fmark" aria-hidden="true">КВАДРО<b>93</b></div>\n<!-- ===== НОВЫЕ СТРОКИ В ФУТЕРЕ ===== -->\n<div class="k3-fbase" style="', s, count=1)
    if not nfm:
        s, nfm = re.subn(r'(<div class="site-footer__copyright)', '<div class="k3-fmark" aria-hidden="true">КВАДРО<b>93</b></div>\\1', s, count=1)
    if not nfm: stats.setdefault('no_fmark', []).append(rel)
    # FAQ
    visible = ('class="mfaq"' in s) or ('class="faq"' in s) or ('<details' in s)
    qas = []
    if rel == '':
        qas = HOME_FAQ; stats['faq_home'] = len(qas)
    elif not visible:
        qas = faq_from_ld(s)
    if qas:
        sec = faq_section(qas, lead)
        if has_fb:
            s = s.replace('<div class="feedback" id="feedback">', sec + '\n<div class="feedback" id="feedback">', 1)
        else:
            s = s.replace('<footer class="site-footer">', sec + '\n<footer class="site-footer">', 1)
        stats['faq_injected'] += 1
    open(fp, 'w', encoding='utf-8', errors='surrogateescape').write(s)
    stats['pages'] += 1
shutil.copy(os.path.join(DEV, 'README.md'), os.path.join(OUT, 'README.md'))
os.makedirs(os.path.join(OUT, '_build'), exist_ok=True)
for f in ('k3build.py', 'sprite.svg'):
    shutil.copy(os.path.join(DEV, f), os.path.join(OUT, '_build', f))
print(stats)
