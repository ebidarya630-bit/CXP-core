# CXP-Core

CXP is the named-text content system in the AXT CORE ecosystem. It lets authors define text content by a public name, store it in COXTEX entries, and let CORE import it without requiring styling code for ordinary text.

## Learn CXP and XOXE CXP

**For learning, understanding, and practicing the complete current CXP and XOXE CXP feature set, read the guide file:**

[examples/COXTEX/cxp-learning-guide/txt.xtcr](examples/COXTEX/cxp-learning-guide/txt.xtcr)

The guide is named `coxtex cxp LR` (stored at the required physical path `examples/COXTEX/cxp-learning-guide/txt.xtcr`). It is bilingual, with Persian first and English second. It includes complete explanations, syntax references, many focused examples, full project examples, testing notes, security guidance, and clearly marked implementation limits.

## XOXE pronunciation

The official one-word pronunciation of **XOXE** is **کوکس**, written phonetically in Latin characters as **COXE**. Read it as one complete word, not as the names of the individual letters.

## Architecture

- **CXP** is the simple named-text content layer. Authors declare a content name and write plain text without needing programming code.
- **COXTEX** is the storage and exchange format. Every content entry is a file named `txt.xtcr`.
- **XOXE CXP** is the programming and rendering engine for advanced text processing and design. It parses XOXE blocks, validates supported properties, loads approved local fonts, and generates HTML/SVG output.

CXP is not a progress display or progress-reporting system.

The guide's COXTEX public name is `coxtex cxp LR`. Its physical filename remains `txt.xtcr`, as required by the COXTEX format.\n\n## COXTEX entry format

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

To enable the CXP-specific XOXE engine, add the extension import:

```xml
<core>
  import xoxe cxp
  import html txt
</core>
```

The statement `import xoxe cxp` enables the extension. It is not a COXTEX content name. Without it, imported COXTEX content remains plain text.

## Current XOXE CXP capabilities

The current CORE implementation includes typography, spacing and box properties, colors and CSS gradients, visual material treatments, 2D/3D CSS transforms, perspective and depth shadows, custom SVG paths, animation timelines and keyframes, whole-word matching, character-range styling, approved local font loading, generated browser input controls, browserScript input wiring, state re-rendering, restricted functions with `set` and `update`, validation, and HTML/SVG output generation.

These features are implemented as a text-design engine. CSS transforms are visual 3D effects, not a real 3D mesh; material names are CSS treatments, not physical simulations. General-purpose conditionals, loops and arbitrary JavaScript are intentionally excluded because they are not text capabilities.

## Local font files

Inside an XOXE block, import a font file from the project's allowed asset root and give it an alias:

```text
<xoxe>
  section = cxp
  import font "assets/fonts/AXT-Sans.woff2" as axt-sans
  <text>
    value = "Welcome to AXT"
    font = axt-sans
  </text>
</xoxe>
```

Supported file formats: `.woff2`, `.woff`, `.ttf`, and `.otf`. Use the alias in the `font` property. Paths must remain inside asset roots explicitly allowed by the host. Remote font downloads are not supported.

## Testing

The CORE repository runs automated regression tests for the implemented CXP and XOXE behavior. The current pass/fail result must be read from the latest GitHub Actions run; this document does not freeze a historical test count.

The latest successful CORE GitHub Actions run passed 65 automated tests with 0 failures (commit `9a05b2e83b5d7e26cbaa61496055bb265958997a`). Coverage includes COXTEX resolution, typography, spacing, gradients, materials, transforms, SVG paths, animation timelines, word matching, character ranges, font loading, browser controls, state re-rendering, validation, and restricted functions. Automated tests of generated markup do not replace visual browser testing.

## Further documentation

See [XOXE-CXP.md](docs/XOXE-CXP.md) for the XOXE CXP architecture and design notes.

For complete learning material, syntax examples, feature descriptions, and limitations, read and study [the CXP learning guide](examples/COXTEX/cxp-learning-guide/txt.xtcr).

The executable resolver and XOXE engine are integrated into the AXT CORE repository. This repository owns the CXP/COXTEX format contract, documentation, and examples.

## License

A license has not yet been selected for this project.
