"""Download only the exact frozen render inputs. No uploaded audio or online speech service."""
import json, hashlib, subprocess, urllib.parse
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
for path in ("ref", "voice", "stems", "orchestra", "render", "checks"):
    Path(path).mkdir(exist_ok=True)
def get(job):
    filename, url, sha = job
    path = Path(filename)
    if path.is_absolute() or ".." in path.parts or path.parts[0] not in ("ref", "orchestra"):
        raise ValueError(path)
    if path.exists() and hashlib.sha256(path.read_bytes()).hexdigest() == sha:
        return
    tmp = path.with_suffix(".part")
    try:
        subprocess.run(["curl", "--proto", "=https", "--proto-redir", "=https", "--retry", "2", "-fsSL", "-o", str(tmp), url], check=True)
        if hashlib.sha256(tmp.read_bytes()).hexdigest() != sha:
            raise ValueError("Input digest mismatch for " + filename)
        tmp.replace(path)
    finally:
        tmp.unlink(missing_ok=True)
root = "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/"
get(("ref/Kokoro.onnx", root + "kokoro-v1.0.onnx", "7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5"))
get(("ref/voices.bin", root + "voices-v1.0.bin", "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d"))
manifest = json.loads(Path("samples.json").read_text())
prefix = "https://raw.githubusercontent.com/sgossner/VSCO-2-CE/" + manifest["rev"] + "/"
with ThreadPoolExecutor(5) as pool:
    list(pool.map(get, [(name, prefix+urllib.parse.quote(url), sha) for name,(url,sha) in manifest["files"].items()]))
