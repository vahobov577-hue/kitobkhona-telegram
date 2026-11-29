"""Собирает весь сайт в один файл rodnichok-site.html (CSS, JS, картинки внутри).
Запуск: python3 build_single.py
"""
import base64, os, re

os.chdir(os.path.dirname(os.path.abspath(__file__)))


def data_uri(path):
    mt = {'webp': 'image/webp', 'png': 'image/png'}[path.rsplit('.', 1)[1]]
    return 'data:%s;base64,%s' % (mt, base64.b64encode(open(path, 'rb').read()).decode())


html = open('index.html').read()

for css in ['assets/css/style.css', 'assets/css/v2.css']:
    text = open(css).read().replace('url(../img/logo-white.png)', 'url(%s)' % data_uri('assets/img/logo-white.png'))
    html = html.replace('<link rel="stylesheet" href="%s">' % css, '<style>' + text + '</style>')

scripts = ['assets/vendor/gsap.min.js', 'assets/vendor/ScrollTrigger.min.js', 'assets/vendor/Flip.min.js',
           'assets/vendor/lenis.min.js', 'assets/js/i18n.js', 'assets/js/water.js', 'assets/js/main.js',
           'assets/js/lab3d.js', 'assets/js/v2.js']
for js in scripts:
    tag = '<script src="%s"></script>' % js
    assert tag in html, js
    code = open(js).read().replace('</script', '<\\/script')
    if js == 'assets/js/lab3d.js':
        # Three.js встраиваем перед 3D-сценой, чтобы не грузить его отдельным файлом
        code = open('assets/vendor/three.min.js').read().replace('</script', '<\\/script') + '\n' + code
    html = html.replace(tag, '<script>' + code + '</script>')

html = html.replace("'assets/img/logo-white.png'", "'%s'" % data_uri('assets/img/logo-white.png'))
html = re.sub(r'(src|href|content)="(assets/img/[^"]+)"', lambda m: '%s="%s"' % (m.group(1), data_uri(m.group(2))), html)
left = re.findall(r'assets/(?:img|css|js)/[^"\')\s]+', html)
assert not left, left[:5]
open('rodnichok-site.html', 'w').write(html)
print('rodnichok-site.html', os.path.getsize('rodnichok-site.html') // 1024, 'KB')
