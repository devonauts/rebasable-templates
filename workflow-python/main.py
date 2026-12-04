"""Rebasable Workflows starter (Python).

Each task call runs in its own container with retries and a timeout; ctx.map_sync fans out to child tasks.
Try it locally: REBASABLE_WF_LOCAL=1 python main.py report '{"urls": ["https://example.com"]}'
"""
import time
import urllib.request

from rebasable import Retry, Schedule, start, task


@task("check", retry=Retry(max_attempts=5), timeout_sec=60)
def check(input, ctx):
    started = time.time()
    with urllib.request.urlopen(input["url"], timeout=30) as res:
        body = res.read()
        return {"url": input["url"], "status": res.status, "bytes": len(body), "ms": round((time.time() - started) * 1000)}


@task("report", timeout_sec=600, schedules=[Schedule("0 6 * * *", input={"urls": ["https://rebasable.com", "https://example.com"]})])
def report(input, ctx):
    results = ctx.map_sync(check, [{"url": u} for u in input["urls"]])
    failing = [r["url"] for r in results if r["status"] >= 400]
    return {"checked": len(results), "failing": failing, "results": results}


if __name__ == "__main__":
    start()
