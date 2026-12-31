# CXP-Core

**CXP (CORE X Progress)** is the progress-reporting specification for the AXT CORE ecosystem.

CXP gives CORE tools and packages a consistent way to report real work in progress, such as discovering COXTEX content, loading source files, parsing content, and resolving imports.

> **Project status:** Specification-first foundation. This repository currently defines the CXP contract and COXTEX integration conventions. A native executable runtime adapter must be implemented against the actual CORE runtime once its parser/runtime interfaces are available.

## Goals

- Report measurable progress, not decorative or time-based percentages.
- Use one consistent progress model across CORE and its packages.
- Support named operations and stages.
- Report completion and failure clearly.
- Allow packages such as COXTEX to publish progress events without owning the progress UI.

## Core concepts

- **Operation:** One user-visible action, such as importing COXTEX content.
- **Stage:** A measurable part of an operation, such as discovery, loading, parsing, or resolving.
- **Progress:** Completed work divided by known total work.
- **Status:** The operation state: pending, running, completed, or failed.

## Progress rules

1. Show a percentage only when a meaningful total is known.
2. Calculate it from completed work, not elapsed time.
3. Do not invent progress by advancing a timer.
4. Mark an operation as 100% only after it has actually completed.
5. If the total is unknown, show an indeterminate loading state instead of a fabricated percentage.
6. If an operation fails, report the failure state and do not leave the UI pretending it is still loading.

## COXTEX integration

COXTEX can report progress for its real import pipeline:

1. Discover the requested COXTEX content by its declared name.
2. Load the matching txt.xtcr source file.
3. Parse the content and its # comments.
4. Resolve the import into the requesting CORE file.
5. Mark the import complete.

These are event descriptions, not fixed percentage allocations. CXP must use measured work counts when available; otherwise it should show an indeterminate state until a measurable total is known.

See SPEC.md and docs/COXTEX.md.

## Repository layout

~~~text
CXP-core/
├── README.md
├── SPEC.md
├── docs/
│   └── COXTEX.md
└── examples/
    └── coxt ex/
        ├── html/
        │   └── txt.xtcr
        └── footer/
            └── txt.xtcr
~~~

## Compatibility

CXP is intended for AXT CORE. The exact native CORE declarations and runtime hooks will be finalized against the CORE language implementation, rather than guessed in this repository.

## License

A license has not yet been selected for this project.
