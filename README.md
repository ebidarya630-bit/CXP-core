# CXP-Core

CXP is the named-text content exchange layer for the AXT CORE ecosystem. It defines how CORE requests text content stored in COXTEX entries and how those entries are identified and resolved.

CXP is **not** a progress display or progress-reporting system.

## COXTEX entry format

Every content entry is stored in a file named `txt.xtcr`. Its first non-empty, non-comment line declares its public name:

```text
name = html txt

Welcome to my website!
# This is a comment and is not part of the imported content.
```

The public name is independent of the physical filename and directory. Different directories can contain different `txt.xtcr` files.

## CORE import

A CORE source requests an entry by its declared name:

```xml
<core>
  import html txt
</core>
```

The CORE host supplies one or more COXTEX search roots. The resolver searches for `txt.xtcr` entries, reads their `name` declarations, and returns the matching text.

## Resolution rules

1. Only files named `txt.xtcr` are COXTEX entries.
2. The declaration is written as `name = <content name>`.
3. Names are matched exactly after trimming surrounding whitespace.
4. Lines beginning with `#` are comments and are excluded from returned content.
5. A missing name is an error.
6. If more than one entry has the same name across the supplied roots, resolution is ambiguous and must fail.
7. Search is limited to the roots explicitly supplied by the host.

## Repository layout

```text
CXP-core/
├── README.md
├── SPEC.md
├── docs/
│   └── COXTEX.md
└── examples/
    └── COXTEX/
        ├── html/
        │   └── txt.xtcr
        └── footer/
            └── txt.xtcr
```

The executable resolver is integrated into the CORE repository. This repository owns the CXP/COXTEX format contract and examples.

## License

A license has not yet been selected for this project.
