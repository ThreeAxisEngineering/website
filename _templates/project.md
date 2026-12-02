---
# HOW TO ADD A PROJECT
# 1. Copy this file into the _projects folder and rename it, e.g. _projects/sallen-key-filter.md
#    (the file name becomes the web address: threeaxisengineering.com/projects/sallen-key-filter/)
# 2. Fill in the lines below. Delete any optional line you don't need.
# 3. Put photos in assets/projects/<file-name>/ (GitHub: Add file > Upload files).
title: Sallen-Key low-pass filter
disciplines: [eee]               # one or more of: mech, aero, eee. The first one sets the colour.
status: In progress              # Planned | In progress | Done
date: 2027-01-15                 # when it started (or finished)
module: Analogue Electronics     # optional: the course topic it puts into practice
summary: A second-order Butterworth filter, designed by hand and checked on the scope.   # one line for the project cards
cover: /assets/projects/sallen-key-filter/cover.jpg   # optional photo
youtube: https://www.youtube.com/watch?v=XXXXXXXXXXX  # optional: the build video
repo: https://github.com/ThreeAxisEngineering/sallen-key-filter  # optional: everything (CAD, code, data) in its own repo
files:                           # optional: direct downloads
  - name: Enclosure CAD
    type: STEP
    url: https://github.com/ThreeAxisEngineering/sallen-key-filter/raw/main/cad/enclosure.step
  - name: Schematic
    type: PDF
    url: /assets/projects/sallen-key-filter/schematic.pdf
---
Write the project up here in Markdown.

## Design
What it had to do and how you worked out the values.

## Build
![The finished board](/assets/projects/sallen-key-filter/board.jpg)

## Test
What the scope showed against the theory, and what you'd change.
