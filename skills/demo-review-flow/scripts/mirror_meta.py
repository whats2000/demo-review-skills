"""Write meta.json for a mirror demo build and refuse a stale base.

    uv run --no-project python mirror_meta.py --repo <demo worktree> --id <id>
        --product <product branch> --dist <build dir> [--on <base demo branch>] [--allow-stale]

The demo branch must contain the product branch's HEAD: a demo built on an older base shows the user behaviour the
product has already dropped. Exit 1 (and no meta.json) when it does not, unless --allow-stale.
meta.json: {id, commit, subject, base, base_commit, product, product_head, current, built_at}.
"""
import argparse
import json
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path


def git(repo: str, *args: str, check: bool = True) -> subprocess.CompletedProcess:
    return subprocess.run(["git", "-C", repo, *args], capture_output=True, text=True, encoding="utf-8",
                          errors="replace", check=check)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", required=True)
    ap.add_argument("--id", required=True)
    ap.add_argument("--product", required=True, help="the product branch, e.g. feat/ship-panel")
    ap.add_argument("--dist", required=True)
    ap.add_argument("--on", default="demo/mirror", help="the branch the demo stands on: demo/mirror or a base demo")
    ap.add_argument("--allow-stale", action="store_true")
    a = ap.parse_args()

    head = git(a.repo, "rev-parse", "HEAD").stdout.strip()
    product_head = git(a.repo, "rev-parse", a.product).stdout.strip()
    current = git(a.repo, "merge-base", "--is-ancestor", product_head, head, check=False).returncode == 0
    base_commit = git(a.repo, "merge-base", a.on, head).stdout.strip()
    if not current and not a.allow_stale:
        print(f"stale: {a.id} ({head[:7]}) does not contain {a.product} {product_head[:7]}. "
              f"Move demo/mirror onto it and rebase the demo first.", file=sys.stderr)
        return 1
    meta = {
        "id": a.id,
        "commit": head[:7],
        "subject": git(a.repo, "log", "-1", "--format=%s").stdout.strip(),
        "base": a.on,
        "base_commit": base_commit[:7],
        "product": a.product,
        "product_head": product_head[:7],
        "current": current,
        "built_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    }
    out = Path(a.dist) / "meta.json"
    out.write_text(json.dumps(meta, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps(meta, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
