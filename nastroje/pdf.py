"""Vyrobí záložní PDF pro každou postavu (potřebuje playwright a Chrome)."""
import http.server, threading, functools, pathlib
from playwright.sync_api import sync_playwright
K = pathlib.Path(__file__).resolve().parent.parent
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(K)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(); s = b.new_page()
    for j in 'ruzena josef vilem marie vaclav anna zdenka albina emanuel karel'.split():
        s.goto(f'http://127.0.0.1:{srv.server_port}/?tisk={j}'); s.evaluate('document.fonts.ready'); s.wait_for_timeout(300)
        s.pdf(path=str(K/f'pdf/{j}.pdf'), prefer_css_page_size=True, print_background=True)
    b.close()
