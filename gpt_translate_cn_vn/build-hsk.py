#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import time
from typing import List, Dict


# ================= CLIENT =================
class CodexClient:
    def __init__(self, bin_name="codex"):
        self.bin = shutil.which(bin_name)
        if not self.bin:
            raise RuntimeError("Chưa cài codex CLI")

    def run(self, prompt: str) -> str:
        proc = subprocess.run(
            [self.bin, "exec", "--skip-git-repo-check"],
            input=prompt,
            text=True,
            capture_output=True,
            encoding="utf-8",
        )

        if proc.returncode != 0:
            raise RuntimeError(proc.stderr)

        return proc.stdout


# ================= UTILS =================
def extract_json(text: str):
    match = re.search(r"\{.*\}", text, re.DOTALL)
    return match.group(0) if match else None


def parse_json(text: str):
    try:
        block = extract_json(text)
        if not block:
            return None
        return json.loads(block)
    except:
        return None


# ================= MAIN LOGIC =================
def translate_file(input_file: str, output_file: str, batch_size=30):
    client = CodexClient()

    with open(input_file, "r", encoding="utf-8") as f:
        data = json.load(f)

    # resume support
    try:
        with open(output_file, "r", encoding="utf-8") as f:
            results = json.load(f)
    except:
        results = []

    done_words = {x["hanzi"] for x in results}

    total = len(data)

    for i in range(0, total, batch_size):
        batch = data[i:i + batch_size]

        # filter những từ chưa làm
        batch = [x for x in batch if x["hanzi"] not in done_words]

        if not batch:
            continue

        words = [x["hanzi"] for x in batch]

        prompt = f"""
ONLY JSON. NO TEXT.

Translate Chinese words to Vietnamese.

Return EXACTLY this format:
{{"results":[{{"hanzi":"汉字","meaningVi":"..."}}]}}

Words:
{words}
"""

        success = False

        for retry in range(5):
            try:
                raw = client.run(prompt)
                print("\nRAW:", raw[:200])

                parsed = parse_json(raw)

                if (
                    not parsed
                    or "results" not in parsed
                    or len(parsed["results"]) < int(len(words) * 0.7)
                ):
                    print("❌ BAD OUTPUT → retry")
                    continue

                # map lại
                mapping = {x["hanzi"]: x["meaningVi"] for x in parsed["results"]}

                for item in batch:
                    hanzi = item["hanzi"]
                    item["meaningVi"] = mapping.get(hanzi, "")

                    results.append(item)
                    done_words.add(hanzi)

                    print(f"✅ {hanzi} → {item['meaningVi']}")

                success = True
                break

            except Exception as e:
                print("❌ ERROR:", e)

        if not success:
            print("⚠️ SKIP BATCH")

        # save mỗi batch (resume-safe)
        with open(output_file, "w", encoding="utf-8") as f:
            json.dump(results, f, ensure_ascii=False, indent=2)

        time.sleep(1)

    print("\n🔥 DONE")


# ================= CLI =================
if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    args = parser.parse_args()

    translate_file("hsk-dataset-with-meaningVi.json", "hsk-dataset-with-meaningVi-final.json", batch_size=100)