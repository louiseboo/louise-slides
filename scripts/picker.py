"""One local, single-use selection. No remote services or persistent listener."""
import json
import re
import secrets
import time
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer

from render import STYLES, CHARTS, DIAGRAMS, check


def validate(s):
    ref = s['ref']
    check(ref in STYLES and s['chart'] in CHARTS and s['drawing'] in DIAGRAMS, 'style')
    check(s['lockup'] in ('auto','official'), 'mark')
    icons = s['icons']
    check(isinstance(icons, list) and len(icons)==3 and
          all(type(i) is int and 0 <= i < 24 for i in icons), 'icons')
    p = s['pal']
    check(isinstance(p['name'],str) and re.fullmatch(r'[\w ·-]{1,28}', p['name']), 'palette')
    check(isinstance(p['c'],list) and len(p['c']) == {'pair':2,'classic':2,'mono':1,'trio':3}[p['mode']]
          and all(re.fullmatch('#[0-9a-fA-F]{6}',c) for c in p['c']), 'colors')
    return dict(ref=ref, origin=ref, tone='base', chart=s['chart'], drawing=s['drawing'],
                icons=icons, lockup=s['lockup'], pal={k:p[k] for k in ('name','mode','c')})


def choose(page, no_open):
    route = '/' + secrets.token_urlsafe(24)
    result = []
    payload = page.encode()

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *_):
            pass

        def respond(self, code, data=b''):
            self.send_response(code)
            self.send_header('Cache-Control','no-store')
            self.send_header('Referrer-Policy','no-referrer')
            self.send_header('X-Frame-Options','DENY')
            self.send_header('Content-Type','text/html; charset=utf-8')
            self.send_header('Content-Length',str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            if self.path == route and self.headers.get('Host') == host:
                self.respond(200, payload)
            else:
                self.respond(404)

        def do_POST(self):
            if (self.path != route or self.headers.get('Host') != host or
                    self.headers.get('Origin') != 'http://' + host or
                    self.headers.get('Content-Type') != 'application/json'):
                return self.respond(403)
            try:
                size = int(self.headers['Content-Length'])
                check(0 < size < 4096, 'size')
                result.append(validate(json.loads(self.rfile.read(size))))
            except (ValueError, KeyError, TypeError, RecursionError):
                return self.respond(400)
            self.respond(200)

    with HTTPServer(('127.0.0.1',0), Handler) as server:
        server.timeout = 1
        host = f'127.0.0.1:{server.server_port}'
        url = 'http://' + host + route
        print(url, flush=True)
        if not no_open:
            webbrowser.open(url)
        end = time.monotonic() + 600
        while not result and time.monotonic() < end:
            server.handle_request()
    return result[0] if result else None
