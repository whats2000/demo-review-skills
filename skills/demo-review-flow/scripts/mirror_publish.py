"""The files and removals for republishing one mirror demo build under features/<id>/.

    uv run --no-project python mirror_publish.py --id <id> --dist <build dir> --listing <file>

--listing is the saved output of the artifact server's list_files for the board (any text that holds its
"path" fields). Prints JSON {"files": [{"as", "path"}...], "remove": [...]}: pass both to publish_files (patch).
Every file under features/<id>/ that the new build does not have is removed, so old hashed assets do not pile up.
"""
import argparse
import json
import re
import sys
from pathlib import Path


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--id", required=True)
    ap.add_argument("--dist", required=True)
    ap.add_argument("--listing", required=True)
    a = ap.parse_args()

    dist = Path(a.dist).resolve()
    if not (dist / "index.html").is_file():
        print(f"no index.html in {dist}", file=sys.stderr)
        return 1
    prefix = f"features/{a.id}/"
    files = [{"as": prefix + p.relative_to(dist).as_posix(), "path": p.as_posix()}
             for p in sorted(dist.rglob("*")) if p.is_file()]
    listing = Path(a.listing).read_text(encoding="utf-8", errors="replace")
    live = set(re.findall(r'"path"\s*:\s*"(' + re.escape(prefix) + r'[^"]+)"', listing))
    new = {f["as"] for f in files}
    print(json.dumps({"files": files, "remove": sorted(live - new)}, ensure_ascii=False, indent=1))
    return 0


if __name__ == "__main__":
    sys.exit(main())
