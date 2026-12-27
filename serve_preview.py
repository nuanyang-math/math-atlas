"""Serve the local Math Atlas without reusing stale pages or styles."""

from argparse import ArgumentParser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit


class AtlasPreviewServer(ThreadingHTTPServer):
    # A course opens several parallel CSS/JS connections. The default queue
    # of five can reject the second tab's requests before a worker starts.
    request_queue_size = 64


class AtlasPreviewHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        # An explicit refresh also evicts HTTP cache entries from older previews.
        if urlsplit(self.path).query == "refresh-preview":
            self.send_header("Clear-Site-Data", '"cache"')
        super().end_headers()


def main():
    parser = ArgumentParser(description="Preview Math Atlas on localhost.")
    parser.add_argument("--port", type=int, default=8744)
    options = parser.parse_args()
    directory = Path(__file__).resolve().parent
    handler = partial(AtlasPreviewHandler, directory=str(directory))
    with AtlasPreviewServer(("127.0.0.1", options.port), handler) as server:
        print(f"Math Atlas preview: http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
