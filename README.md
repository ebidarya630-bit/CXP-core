# AXT CXP-Core

CXP is AXT's advanced text-file system. It is designed for creating, organizing, resolving, processing, and presenting professional text content. It is not merely a plain-text import feature.

## Architecture

- CXP is the overall advanced text-file system.
- COXTEX defines how CXP text entries are stored and named. Each entry is physically stored as txt.xtcr; its public name is declared inside the file.
- XOXE CXP is the advanced text programming and rendering engine. It provides typography, text shaping, style trees, animation, local fonts, input bindings, safe functions, and HTML/SVG output.
- CORE is a separate source-language kernel. Its main file does not import or enable XOXE CXP. The host/runtime connects CORE import declarations to CXP when needed.

## Repositories

- AXT CORE: https://github.com/ebidarya630-bit/core
- This repository: CXP, COXTEX resolver, and the independent XOXE CXP engine.

## XOXE pronunciation

The official one-word pronunciation of XOXE is کوکس, written phonetically in Latin characters as COXE. Read it as one complete word, not letter by letter.

## COXTEX entry

    name = hero heading

    Welcome to AXT.

The file must be named txt.xtcr. Its directory does not define the public name.

## XOXE CXP text

    <xoxe>
      section = cxp
      <text>
        value = "Build the future with AXT CORE"
        font = Arial
        size = 30px
        weight = 800
        color = "#08FFC8"
        align = center
        <word value="AXT" material="metallic" />
      </text>
    </xoxe>

The same <xoxe>...</xoxe> tags are used across sections. The section = cxp declaration identifies the owner.

## Advanced capabilities

- Typography, font aliases, spacing, layout, borders, outlines and shadows.
- Gradients and visual material treatments.
- Rotation, skew, scaling, perspective, depth effects and curved SVG text.
- Whole-word matching and styling.
- Character ranges indexed by grapheme clusters, including joined emoji and combining marks.
- Nested style trees with inherited parent styles and child overrides.
- Custom SVG paths and animation timelines/keyframes.
- Text, number and boolean input controls with generated browser event wiring.
- State updates and re-rendering through restricted set and update functions.
- Local font loading with path containment and size checks.

General-purpose conditionals, loops and arbitrary JavaScript are intentionally excluded. They are not text-processing capabilities.

Implementation boundary: current 3D transforms are CSS perspective/transform effects, not a WebGL mesh renderer. Material presets are visual CSS treatments, not physical material simulation. The compiler does not claim otherwise. Automated tests validate generated output and runtime behavior; they do not replace visual testing across browsers.

## JavaScript API

    import { resolveCXP, compileXOXE, runXOXE } from "@axt/cxp-core";

    const text = await resolveCXP("hero heading", ["./content"]);
    const compiled = compileXOXE(text);
    const runtime = runXOXE(text);

compileXOXE returns HTML/SVG, output metadata, input declarations, function definitions, animation CSS, and a restricted browser binding script. The host is responsible for inserting the output and executing the generated binding script where browser interaction is required.

## Tests

Run with Node.js 20 or newer using npm test. GitHub Actions runs the test suite on pushes and pull requests.

## Learning guide

For detailed explanations, examples, and exercises, read the CXP learning guide at examples/COXTEX/cxp-learning-guide/txt.xtcr.

## License

A license has not yet been selected for this project.
