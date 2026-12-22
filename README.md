# Tapeout manual

The player manual for Tapeout, a game about building digital circuits. It covers every part, the interface and how to go from a first circuit to a finished chip. Many pages have small working boards you can click.

Tapeout is in pre-alpha. The manual describes the new tape workbench, which is still being built, so the game may not match every page yet.

## Build it

```
python3 -m venv .venv
.venv/bin/pip install -r manual/requirements.txt
.venv/bin/mkdocs build -f manual/mkdocs.yml
```

Open `assets/manual/index.html`. Read the Docs builds the same site from `.readthedocs.yaml`.

## Found a mistake?

Open an issue with the page name and what is wrong. The pages are copied here from the game's own files, so fixes are made there first.

## Fonts

Jost and JetBrains Mono use the SIL Open Font License, and Permanent Marker uses the Apache License 2.0. Their license files are next to the fonts.
