"""Check revised XP copy against all four 261218 Word documents."""
import json
import re
import unittest
from pathlib import Path
from xml.etree import ElementTree
from zipfile import ZipFile

PROJECT = Path(__file__).resolve().parents[1]
ROOT = PROJECT.parents[1]
SOURCE = (PROJECT / "src/pages/xp-page.tsx").read_text()
FILES = {
    "believer": "New_XP_Already_Received_Page_261218_1797633350105.docx",
    "rededicated": "New_XP_Rededicated_Page_261218_1797633355179.docx",
    "received": "New_XP_Received_Page_261218_1797633353973.docx",
    "did-not-pray": "New_XP_Did_Not_Pray_Page_261218_1797633348630.docx",
}


class XPSourceTests(unittest.TestCase):
    def test_every_supplied_line_matches_xp_page(self):
        ns = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
        for page, filename in FILES.items():
            with self.subTest(page=page):
                with ZipFile(ROOT / "attached_assets" / filename) as archive:
                    root = ElementTree.fromstring(archive.read("word/document.xml"))
                lines = []
                for p in root.findall(f".//{ns}body/{ns}p"):
                    raw = "".join(
                        (e.text or "") if e.tag.endswith("}t") else "\n" if e.tag.endswith("}br") else ""
                        for e in p.iter()
                        if e.tag.split("}")[-1] in ("t", "br")
                    )
                    for part in raw.splitlines():
                        cleaned = part.strip()
                        if cleaned:
                            lines.append(cleaned)
                self.assertEqual(lines[0], f"URL: https://follow.jesusonline.com/xp/{page}")
                for line in lines[1:]:
                    # Strip leading numbered prefixes ("1 ", "2 ") or ">> " prefix
                    text = re.sub(r"^(?:\d+\s+|>>\s*)", "", line).strip()
                    self.assertIn(text, SOURCE, f"{page} missing: {text}")

    def test_supplied_video_destination_uses_the_matching_video(self):
        app = (PROJECT / "src/App.tsx").read_text()
        self.assertIn('<Route path="/videos/Gods-Vision">', app)
        self.assertIn('<VideosPage videoId="psw_5rn9WFY" />', app)

    def test_xp_pages_link_directly_to_articles_and_topics_with_circular_badges(self):
        for href in [
            "/adv/begin-the-adventure",
            "/adv/your-new-identity-christ",
            "/adv/citizen-of-heaven",
            "/adv/the-holy-spirit",
            "/xp/know-Jesus",
            "/videos/Gods-Vision",
            "/connect-with-god",
            "/hope",
            "/relationships",
        ]:
            self.assertIn(json.dumps(href), SOURCE)
        self.assertIn("rounded-full", SOURCE)
        self.assertIn("ChevronsRight", SOURCE)


if __name__ == "__main__":
    unittest.main()
