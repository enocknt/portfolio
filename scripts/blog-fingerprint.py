#!/usr/bin/env python3
"""Print a stable hash of the dev.to posts that the site's blog mirrors.

Used by the deploy workflow to decide, on scheduled runs, whether anything
changed on dev.to before rebuilding — so a weekly sync only republishes when
there is actually new/edited/removed content. The hashed fields match what the
blog renders (title, excerpt, tags, date), so edits are detected too.
"""
import hashlib
import json
import sys
import urllib.request

USERNAME = "enocknt"
URL = f"https://dev.to/api/articles?username={USERNAME}&per_page=1000"


def main() -> int:
    # Accept-Encoding: identity — dev.to's CDN can serve a badly stale gzip variant of
    # this endpoint, which would silently fingerprint an empty post list.
    request = urllib.request.Request(
        URL,
        headers={"User-Agent": "enock.com.br-blog-sync", "Accept-Encoding": "identity"},
    )
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            articles = json.load(response)
    except Exception as error:  # noqa: BLE001 - surface any failure to the caller
        print(f"blog-fingerprint: failed to fetch dev.to articles: {error}", file=sys.stderr)
        return 1

    items = sorted(
        (
            [
                article["id"],
                article.get("edited_at") or article.get("published_at"),
                article.get("title", ""),
                article.get("description", ""),
                article.get("tag_list", []),
            ]
            for article in articles
        ),
        key=lambda item: item[0],
    )
    payload = json.dumps(items, ensure_ascii=False, sort_keys=True).encode("utf-8")
    print(hashlib.sha256(payload).hexdigest())
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
