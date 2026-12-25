"""Začasen preizkus: ali Buffer sprejme video iz GitHub Releases. Nič ne objavi."""
import json, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from post import _buffer_soft
T = "kind name ofType{kind name ofType{kind name ofType{kind name}}}"
if sys.argv[1] == "schema":
    for n in ["DeletePostInput", "PostInput", "PostsInput", "PostsFiltersInput", "Asset", "VideoAsset", "PostMetric", "PostMetrics", "PostPublishingError", "DeletePostPayload", "VideoAssetInput", "VideoMetadataInput"]:
        d, e = _buffer_soft('{t:__type(name:"%s"){name kind fields{name type{%s}} inputFields{name type{%s}} possibleTypes{name}}}' % (n, T, T))
        t = (d or {}).get("t")
        def ty(x):
            while x.get("ofType"): x = x["ofType"]
            return x["name"]
        print("TT", n, e or (t and (t["kind"], [(f["name"], ty(f["type"])) for f in (t["fields"] or t["inputFields"] or [])], [p["name"] for p in t["possibleTypes"] or []])))
    d, e = _buffer_soft('{__schema{queryType{fields{name args{name type{%s}} type{%s}}}}}' % (T, T))
    for f in d["__schema"]["queryType"]["fields"]:
        print("TT Q", f["name"], [a["name"] for a in f["args"]], f["type"]["name"] or (f["type"]["ofType"] or {}).get("name"))
    d, e = _buffer_soft('{t:__type(name:"Post"){fields{name type{%s}}}}' % T)
    print("TT Post", [(f["name"], f["type"]) for f in d["t"]["fields"] if f["name"] in ("assets", "metrics", "error", "externalLink")])

FIELDS = "id status dueAt sentAt externalLink error{message} assets{type status mimeType source thumbnail} metrics{name value}"


def get(pid):
    d, e = _buffer_soft("query($i:PostInput!){post(input:$i){%s}}" % FIELDS, {"i": {"id": pid}})
    return (d or {}).get("post") or {"err": str(e)[:300]}


if sys.argv[1] == "draft":
    import subprocess, time, datetime, requests
    from post import _channels, CREATE
    from series import pick_channels
    repo = os.environ["GITHUB_REPOSITORY"]
    hist = json.load(open("series/state.json"))["history"]
    for h in hist[-12:]:
        for svc, pid in h["buffer"].items():
            p = get(pid)
            print("TT H", h["index"], svc, p.get("status"), p.get("sentAt"), p.get("externalLink"), p.get("err") or p.get("error"), {m["name"]: m["value"] for m in p.get("metrics") or []})
    r = subprocess.run(["gh", "release", "create", "video-test", "series/trading/ep23clip.mp4", "series/trading/ep21.mp4", "--repo", repo, "--prerelease", "--title", "test", "--notes", "Preizkus shranjevanja videov (začasno)."], capture_output=True, text=True)
    print("TT release", r.returncode, r.stdout.strip(), r.stderr.strip()[:300])
    rel = f"https://github.com/{repo}/releases/download/video-test/"
    raw = f"https://raw.githubusercontent.com/{repo}/main/series/trading/"
    time.sleep(5)
    for u in (raw + "ep23clip.mp4", rel + "ep23clip.mp4", rel + "ep21.mp4"):
        x = requests.head(u, allow_redirects=True, timeout=60)
        g = requests.get(u, headers={"Range": "bytes=0-99"}, timeout=60)
        print("TT head", x.status_code, "redirects", len(x.history), x.headers.get("content-type"), x.headers.get("content-length"), "range", g.status_code, u.split("/")[-3:])
    ig, yt = pick_channels(_channels())
    due = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=60)).isoformat(timespec="seconds").replace("+00:00", "Z")
    made = []
    try:
        for name, url in (("raw", raw + "ep23clip.mp4"), ("release", rel + "ep23clip.mp4"), ("release-39MB", rel + "ep21.mp4"), ("neobstojeca", rel + "ne-obstaja.mp4")):
            for svc, ch, meta in (("ig", ig, {"instagram": {"type": "reel", "shouldShareToFeed": True}}), ("yt", yt, {"youtube": {"title": "TEST (osnutek)", "categoryId": "1", "madeForKids": False}})):
                d, e = _buffer_soft(CREATE, {"input": {"channelId": ch["id"], "text": "TEST (osnutek, ne objavi)", "saveToDraft": True, "schedulingType": "automatic", "mode": "customScheduled", "dueAt": due, "assets": [{"video": {"url": url}}], "metadata": meta}})
                c = (d or {}).get("createPost") or {}
                print("TT create", name, svc, "OK" if "post" in c else ("ZAVRNJENO", c.get("message") or str(e)[:300]))
                if "post" in c:
                    pid = c["post"]["id"]; made.append((name, svc, pid))
                    st = get(pid).get("status")
                    if st != "draft":
                        print("TT NI OSNUTEK, brišem takoj:", st)
                        break
        for wait in (20, 60):
            time.sleep(wait)
            for name, svc, pid in made:
                p = get(pid)
                print("TT poll", wait, name, svc, p.get("status"), p.get("err") or p.get("error"), p.get("assets"))
    finally:
        for name, svc, pid in made:
            d, e = _buffer_soft("mutation($i:DeletePostInput!){deletePost(input:$i){__typename}}", {"i": {"id": pid}})
            print("TT delete", name, svc, (d or {}).get("deletePost") or e, "->", get(pid).get("status"))
