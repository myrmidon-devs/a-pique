"""Une src/ en un único index.html. Uso: python3 build.py"""
from pathlib import Path
s = Path(__file__).parent / 'src'
r = lambda n: (s / n).read_text(encoding='utf-8')
html = r('shell.html') + '<script>\n' + r('art.js') + '</script>\n<script>\n' + r('app.js') + '</script></body></html>\n'
(s.parent / 'index.html').write_text(html, encoding='utf-8')
