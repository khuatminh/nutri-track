"""python3 office-saas/test_spec.py — checks the LLM output whitelist."""
import os, sys, tempfile
os.environ["SAAS_DB"] = os.path.join(tempfile.mkdtemp(), "t.db")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from server import clean_spec

s = clean_spec({"name": "x" * 99, "time": "noon", "particles": "snow", "plants": 9, "city": "yes", "neon": -3,
                "desk": "#AABBCC", "chair": "red", "evil": "<script>",
                "zones": {"eng": {"color": "#112233", "name": "  Buồng máy  "}, "hack": {"color": "#000000"}, "qa": "x"}})
assert s == {"name": "x" * 40, "particles": "snow", "plants": 3, "neon": 0.0, "desk": "#AABBCC",
             "zones": {"eng": {"color": "#112233", "name": "Buồng máy"}}}, s
assert clean_spec({"zones": []}) == {}
print("ok")
