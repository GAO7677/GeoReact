"""Preview the static GeoReact page on loopback, with byte ranges for video seeking."""

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import re


class PreviewHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def send_head(self):
        self.bytes_left = None
        path = Path(self.translate_path(self.path))
        requested = self.headers.get("Range", "")
        match = re.fullmatch(r"bytes=(\d{0,20})-(\d{0,20})", requested.strip())
        if not match or not any(match.groups()) or not path.is_file():
            return super().send_head()

        stat = path.stat()
        modified = self.date_time_string(stat.st_mtime)
        if self.headers.get("If-Range", modified) != modified:
            return super().send_head()
        size = stat.st_size
        first, last = match.groups()
        start = int(first) if first else max(0, size - int(last))
        end = min(size - 1, int(last)) if first and last else size - 1
        if start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None

        stream = path.open("rb")
        stream.seek(start)
        self.bytes_left = end - start + 1
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(str(path)))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(self.bytes_left))
        self.send_header("Last-Modified", modified)
        self.end_headers()
        return stream

    def copyfile(self, source, output):
        try:
            if self.bytes_left is None:
                return super().copyfile(source, output)
            while self.bytes_left:
                chunk = source.read(min(65536, self.bytes_left))
                if not chunk:
                    break
                output.write(chunk)
                self.bytes_left -= len(chunk)
        except (BrokenPipeError, ConnectionResetError):
            pass  # Browsers cancel buffered reads when switching clips or seeking.


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8776)
    port = parser.parse_args().port
    docs = Path(__file__).resolve().parent / "docs"
    with ThreadingHTTPServer(("127.0.0.1", port), partial(PreviewHandler, directory=docs)) as server:
        print(f"GeoReact preview at http://127.0.0.1:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
