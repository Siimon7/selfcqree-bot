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
