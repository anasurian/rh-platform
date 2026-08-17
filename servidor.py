"""
RH Platform — Servidor local simples
Execute: python servidor.py
Acesse:  http://localhost:3000
"""
import http.server
import socketserver
import webbrowser
import os

PORT = 3000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def log_message(self, format, *args):
        print(f"  [{self.address_string()}] {format % args}")

print("=" * 50)
print("  RH Platform — Servidor local")
print(f"  URL: http://localhost:{PORT}/login.html")
print("  Pressione Ctrl+C para parar")
print("=" * 50)

webbrowser.open(f"http://localhost:{PORT}/login.html")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    httpd.serve_forever()
