"""Render the Blender camera path with WebGPU. Run from the repository root."""
import base64
import http.server
import os
from pathlib import Path
import sys
import threading
from playwright.sync_api import sync_playwright

output = Path(sys.argv[1])
output.mkdir(parents=True, exist_ok=True)
with http.server.ThreadingHTTPServer(("127.0.0.1", 0), http.server.SimpleHTTPRequestHandler) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"),
                                     args=["--enable-unsafe-webgpu", "--use-angle=swiftshader",
                                           "--use-webgpu-adapter=swiftshader"])
        page = browser.new_page()
        page.on("pageerror", lambda error: print(error, flush=True))
        page.goto(f"http://127.0.0.1:{server.server_port}/media/forum/")
        page.wait_for_function("!!window.draw", timeout=60000)
        for i in range(120):
            data = page.evaluate("i => window.draw(i, 3840)", i)
            (output / f"forum{i:03}.jpg").write_bytes(base64.b64decode(data))
        browser.close()
    server.shutdown()
