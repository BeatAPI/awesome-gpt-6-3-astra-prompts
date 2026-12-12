"""Parse one collector document, preserving quoted CSV newlines and literal prompt blocks."""
import csv
import io
import json
import re
import sys
from pathlib import Path


def unpack(obj):
    if isinstance(obj, list):
        return obj
    if isinstance(obj.get("target_model"),dict) and obj["target_model"].get("id") not in (None,"gpt-6.3-astra"):
        raise ValueError("Collector model does not match GPT-6.3 Astra")
    for key in ("cases", "records", "items", "rows", "data", "prompts"):
        if key in obj and isinstance(obj[key], (list, dict)):
            return unpack(obj[key])
    return [obj]


def md_records(text):
    fenced = re.findall(r"^```(?:json|jsonl)\s*\n([\s\S]*?)^```\s*$", text, re.M)
    if fenced:
        rows = []
        for body in fenced:
            try:
                rows.extend(unpack(json.loads(body)))
            except json.JSONDecodeError:
                for line in body.splitlines():
                    if line.strip():
                        rows.extend(unpack(json.loads(line)))
        return rows
    lines = text.splitlines()
    tables = []
    for i in range(len(lines) - 1):
        if "|" in lines[i] and re.fullmatch(r"[\s|:-]+", lines[i+1]) and "-" in lines[i+1]:
            split = lambda s: [v.strip().replace(r"\|","|").replace("<br>", "\n") for v in re.split(r"(?<!\\)\|",s.strip().strip("|"))]
            keys = split(lines[i])
            for line in lines[i+2:]:
                if "|" not in line or not line.strip(): break
                vals = split(line)
                if len(vals) != len(keys): raise ValueError("Markdown table column count")
                tables.append(dict(zip(keys, vals)))
    if tables: return tables
    records, row = [], {}
    i = 0
    while i < len(lines):
        line = lines[i]
        i += 1
        heading = re.match(r"^#{1,3}\s+(.+)", line)
        if heading:
            if row.get("source_url") or row.get("prompt_text"): records.append(row); row = {}
            row.setdefault("title", heading[1].strip())
            continue
        match = re.match(r"^\s*(?:[-*]\s+)?(?:\*\*)?([\w -]+?)(?:\*\*)?\s*[:：](?:\*\*)?\s*(.*)$", line)
        if not match: continue
        key, value = match[1].strip(), match[2]
        if key in row and key in ("source_url","slug"): records.append(row); row = {}
        if value in ("|", "|-", ">"):
            block = []
            while i < len(lines) and (not lines[i] or lines[i].startswith((" ", "\t"))):
                block.append(lines[i]); i += 1
            import textwrap
            value = textwrap.dedent("\n".join(block)).rstrip("\n")
        elif not value and i < len(lines) and lines[i].startswith(("```","~~~")):
            marker = re.match(r"^(`+|~+)", lines[i])[0]; i += 1
            block = []
            while i < len(lines) and lines[i].strip() != marker:
                block.append(lines[i]); i += 1
            if i == len(lines): raise ValueError("Unclosed prompt fence")
            i += 1; value = "\n".join(block)
        elif value[:1] in ("'", '"') and value[-1:] == value[:1]:
            value = value[1:-1]
        row[key] = value
    if row: records.append(row)
    return records


file = Path(sys.argv[1])
text = file.read_bytes().decode("utf-8-sig")
ext = file.suffix.lower()
if ext == ".json": result = unpack(json.loads(text))
elif ext in (".jsonl", ".ndjson"): result = [row for line in text.splitlines() if line.strip() for row in unpack(json.loads(line))]
elif ext == ".csv": result = list(csv.DictReader(io.StringIO(text, newline=""), strict=True))
else: result = md_records(text)
print(json.dumps(result, ensure_ascii=False))
