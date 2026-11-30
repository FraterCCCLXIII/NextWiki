#!/usr/bin/env python3
"""Static server for the atlas that forbids caching.

ES modules are cached per URL by the browser, so an edited app.js keeps being
served from memory and the page silently runs the old code. This server tells
the browser to never store anything, which makes a plain reload always load the
file that is on disk.

    python3 tools/serve-atlas.py [port]
"""

import functools
import http.server
import os
import sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "apps/web/public/atlas")
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 4173


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    handler = functools.partial(Handler, directory=os.path.abspath(ROOT))
    with http.server.ThreadingHTTPServer(("127.0.0.1", PORT), handler) as httpd:
        print(f"atlas on http://127.0.0.1:{PORT}/ (no-store)")
        httpd.serve_forever()
