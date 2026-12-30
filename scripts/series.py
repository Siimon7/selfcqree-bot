"""
Zgodbe (Red Ink Episodes): vsak dan objavi naslednjo epizodo iz series/queue.json
na nov Instagram profil (Reel) prek Bufferja (YouTube Short samo, če je SERIES_YOUTUBE=1).

  python scripts/series.py publish   -> objavi naslednjo epizodo
  python scripts/series.py status    -> izpiše, katera epizoda je na vrsti

Nove serije: videe daj v series/<ime>/ in jih dodaj na konec series/queue.json.
"""
import json, os, sys, datetime

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from post import _buffer, _buffer_soft, _channels, CREATE, fail, warn, ROOT

QUEUE = os.path.join(ROOT, "series", "queue.json")
STATE = os.path.join(ROOT, "series", "state.json")

HASHTAGS = "#animation #story #litrpg #fantasy #storytime #webnovel #shorts"


MAX_YT = 3  # največ poskusov objave na YouTube za eno epizodo
# YouTube je izklopljen (Simon, 2026-12-30: Buffer Free ne objavlja več na YouTube). Vklop: repo spremenljivka SERIES_YOUTUBE=1
YOUTUBE_ON = (os.environ.get("SERIES_YOUTUBE") or "").strip() == "1"


def load(path, default):
    if os.path.exists(path):
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    return default


def save_state(s):
    with open(STATE, "w", encoding="utf-8") as f:
        json.dump(s, f, indent=2, ensure_ascii=False)


def pick_channels(chans):
    """Instagram, ki NI @selfcqree (ali ime iz SERIES_IG), in YouTube kanal."""
    want = (os.environ.get("SERIES_IG") or "").lower().lstrip("@")
    igs = [c for c in chans if c["service"].lower() == "instagram"]
    if want:
        ig = next((c for c in igs if want in (c["name"] or "").lower()), None)
    else:
        ig = next((c for c in igs if "selfcqree" not in (c["name"] or "").lower()), None)
    yt = next((c for c in chans if c["service"].lower() == "youtube"), None) if YOUTUBE_ON else None
    return ig, yt


def make_base(ep):
    repo = os.environ["GITHUB_REPOSITORY"]
    branch = os.environ.get("GITHUB_REF_NAME", "main")
    url = ep.get("url") or f"https://raw.githubusercontent.com/{repo}/{branch}/{ep['file']}"  # "url": video v GitHub Releases (tools/media.sh)
    due = (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(minutes=5)).isoformat(timespec="seconds").replace("+00:00", "Z")
    if (ep.get("due") or "") > due:  # neobvezno: točen čas objave v UTC, npr. "2026-12-22T16:00:00Z"
        due = ep["due"]
    return {"schedulingType": "automatic", "mode": "customScheduled", "dueAt": due, "assets": [{"video": {"url": url}}]}


def check_recent(s, n=5):
    """Izpiše, ali so zadnje objave res na profilih (sent = objavljeno). Samo bere in nikoli ne ustavi objave."""
    for h in s["history"][-n:]:
        for svc, pid in h["buffer"].items():
            try:
                d, err = _buffer_soft("query($i:PostInput!){post(input:$i){status externalLink error{message}}}", {"i": {"id": pid}})
                p = (d or {}).get("post") or {}
                print(f"STANJE {svc} {h['title']}: {p.get('status') or err} {p.get('externalLink') or ''} {(p.get('error') or {}).get('message') or ''}")
            except Exception as e:
                print(f"STANJE {svc} {h['title']}: ni podatka ({type(e).__name__})")


def publish():
    queue = load(QUEUE, [])
    s = load(STATE, {"next": 0, "history": []})
    posted = {h["index"] for h in s["history"]}
    check_recent(s)
    forced = (os.environ.get("SERIES_INDEX") or "").strip()
    if forced:
        i = int(forced)
        if i in posted:
            print(f"Epizoda {i} je že objavljena.")
            if retry_youtube(s, queue, i):
                sys.exit(1)
            return
    else:
        retry_youtube(s, queue)
        i = s["next"]
        while i in posted:  # preskoči epizode, ki so bile objavljene ročno
            i += 1
    if i >= len(queue):
        print("Vse epizode so objavljene. Dodaj novo serijo v series/queue.json.")
        return
    ep = queue[i]

    ig, yt = pick_channels(_channels())
    if only_yt := (ep.get("only") == "youtube" and not YOUTUBE_ON):
        print(f"Preskočeno (samo YouTube, ki je izklopljen): {ep['title']}")
    if not ig and not yt and not only_yt:
        fail("V Bufferju ni novega Instagram ali YouTube kanala za zgodbe.")

    base = make_base(ep)
    caption = ep.get("caption") or f"{ep['hook']}\n\n{ep['title']}\n{ep['question']} 👇\nFollow so you don't miss the next episode.\n.\n.\n{HASHTAGS}"
    done = {}

    only = ep.get("only")
    if only == "youtube":
        ig = None
    if only == "instagram":
        yt = None
    if ig:
        res = _buffer(CREATE, {"input": dict(base, channelId=ig["id"], text=caption,
                                             metadata={"instagram": {"type": "reel", "shouldShareToFeed": True}})})["createPost"]
        if "post" not in res:
            fail("Buffer ni sprejel Reela:", res.get("message"))
        done["instagram"] = res["post"]["id"]
        print(f"Instagram {ig['name']}: {ep['title']} ob {res['post']['dueAt']}")

    yt_problem = None
    if yt:
        yt_problem = send_youtube(ep, yt, base, caption, done)

    entry = {"index": i, "title": ep["title"], "buffer": done,
             "date": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="minutes")}
    if yt_problem:
        entry["youtube_" + yt_problem] = 1  # "failed" = zavrnjeno (poskusi znova), "unknown" = ni jasno (ne ponavljaj, da ne bo dvojnika)
    s["history"].append(entry)
    if not forced:
        s["next"] = i + 1
    save_state(s)
    if yt_problem:
        sys.exit(1)  # stanje je shranjeno; rdeč zagon, da GitHub pošlje obvestilo


def send_youtube(ep, yt, base, caption, done):
    """Pošlje Short v Buffer. Vrne None (uspelo), "failed" (zavrnjeno) ali "unknown" (ni jasno, ali je sprejeto)."""
    desc = ep.get("description") or caption
    try:
        data, err = _buffer_soft(CREATE, {"input": dict(base, channelId=yt["id"], text=desc,
                                                        metadata={"youtube": {"title": ep["title"][:100], "categoryId": "1",
                                                                              "madeForKids": False}})})
    except Exception as e:  # npr. timeout: Buffer je objavo morda vseeno sprejel
        warn("YouTube: ni odgovora, preveri v Bufferju:", type(e).__name__, "|", ep["title"])
        return "unknown"
    r = (data or {}).get("createPost") or {}
    if "post" in r:
        done["youtube"] = r["post"]["id"]
        print(f"YouTube {yt['name']}: {ep['title']} ob {r['post']['dueAt']}")
        return None
    warn("YouTube: objava ni uspela:", err or r.get("message"), "|", ep["title"])
    return "unknown" if isinstance(err, str) else "failed"


def retry_youtube(s, queue, only_index=None):
    """Epizode, ki jih je YouTube zavrnil, poskusi znova (največ MAX_YT poskusov skupaj). Vrne True, če je kaj spet spodletelo."""
    todo = [h for h in s["history"] if 0 < h.get("youtube_failed", 0) < MAX_YT and only_index in (None, h["index"])]
    if not todo or not YOUTUBE_ON:
        return False
    _, yt = pick_channels(_channels())
    bad = False
    for h in todo:
        if not yt:
            return True
        ep = queue[h["index"]]
        res = send_youtube(ep, yt, make_base(ep), ep.get("caption") or ep["title"], h["buffer"])
        if res is None:
            del h["youtube_failed"]
        elif res == "unknown":
            del h["youtube_failed"]
            h["youtube_unknown"] = 1
            bad = True
        else:
            h["youtube_failed"] += 1
            bad = True
        save_state(s)
    return bad


def status():
    queue = load(QUEUE, [])
    s = load(STATE, {"next": 0})
    print(f"Na vrsti: {s['next'] + 1} / {len(queue)}")


if __name__ == "__main__":
    {"publish": publish, "status": status}[sys.argv[1] if len(sys.argv) > 1 else "status"]()
