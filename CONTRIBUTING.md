# Contribute a record

Use Node 22 and Python 3. Put original X or Reddit permalinks in a collection folder. The importer reads UTF-8 JSON arrays or case envelopes, JSONL, quoted multiline CSV, Markdown tables, fenced JSON and Markdown field lists. For a multiline Markdown prompt, place a fenced text block immediately after the prompt_text field. Consult fixtures/smoke-inbox for examples.

Include title, category, creator_handle, source_url, prompt_text, prompt_status and brief English notes describing the evidence. Preserve the creator’s wording, publication date when available, and distinguish source-disclosed instructions from verbatim prompts. For an official or community demonstration without a disclosed prompt, use source-stated. Keep the supplied description and its evidence type together. Optional fields include title_zh, notes, notes_zh, media_preview (HTTPS image), duration, clock_budget, source_date and is_3d_featured. Record dates as ISO dates. Use the category identifiers in data/blueprints.json. A documented 3D application may be featured across categories using the collector’s dual_repo flag.

The default source is the dated Astra inbox. Pass a directory to override it. Ingestion merges identical records by canonical source and case slug. Multiple distinct examples can share a permalink. Supplied SHA-256 values must match the unmodified source text. Conflicting copies stop the run before data is changed. Review existing records explicitly when correcting or removing a source. Maintain BeatAPI originals in data/blueprints.json. A permalink establishes attribution. Verify wording, model evidence and permission separately before public distribution.

~~~sh
node scripts/ingest-inbox.mjs /path/to/collection
node scripts/build.mjs
node scripts/validate.mjs
node scripts/smoke.mjs
~~~

data/cases.json contains community and official source entries. For the December 12 collection, the adapter maps all five incoming categories, source types and editorial English titles by stable ID. Use --check for a read-only preflight. data/prompts.csv and data/prompts.jsonl contain those entries followed by the original blueprints, in the same order as the distribution packs. Smoke tests run in a disposable repository copy.
