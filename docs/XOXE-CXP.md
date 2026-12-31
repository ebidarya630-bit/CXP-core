# XOXE CXP

For complete learning material, examples, tested capabilities, and current limitations, read and study [the CXP learning guide](../examples/COXTEX/cxp-learning-guide/txt.xtcr). The guide is the main plain-text learning resource for understanding CXP and XOXE CXP.

XOXE is the programming and execution engine for the CXP text system. It is not merely a text-decoration add-on.

## Architecture boundary

- **CXP / COXTEX** is the simple content layer. It declares the public content name and stores plain text. Ordinary content needs no styling or programming code.
- **XOXE CXP** is the engine and programming layer. It owns parsing, inputs, tags, functions, state updates, validation, font loading, text layout, effects, and rendered output.
- **XOXT** is the section-kernel concept. Each section can have a section-specific kernel and command set. This document describes the CXP specialization; it does not claim that a universal XOXT runtime exists.

Enable the CXP XOXE extension from CORE:

```xml
<core>
  import xoxe cxp
  import heading txt
</core>
```

The statement `import xoxe cxp` is an extension switch, not a COXTEX content import. Without it, COXTEX remains ordinary plain text.

## Official name and pronunciation

**XOXE** is pronounced as one complete word: **کوکس**. Its Latin phonetic spelling is **COXE**. Do not spell the letters out separately.

## Ownership marker and common tags

Every section uses the same opening and closing tags:

```text
<xoxe>
  section = cxp
  ...
</xoxe>
```

The `section` declaration tells the host which section-specific XOXE kernel owns the block. The tags themselves do not change between file types or sections.

## CXP plain content stays simple

A basic COXTEX entry:

```text
name = heading txt

Build the future with AXT CORE.
```

The public name is declared by `name = ...`; the content is plain text. No XOXE code is needed unless advanced behavior or presentation is desired.

## XOXE text block

```text
<xoxe>
  section = cxp
  <text>
    value = "Build the future with AXT CORE"
    font = Arial
    size = 30px
    weight = 800
    color = "#08FFC8"
    align = center
    direction = ltr
    letter-spacing = 1px
    word-spacing = 3px
    line-height = 1.3
    <word value="AXT" color="#08FFC8" weight="900" />
    <word value="CORE" material="metallic" material-color="#B8C2CC" />
  </text>
</xoxe>
```

## Implemented engine capabilities in CORE

The current CORE integration contains an initial XOXE compiler, restricted runtime, style validator, local font loader, and HTML/SVG output generator.

### Typography and layout

- Font family and imported font aliases
- Font size, weight, italic, and stretch
- Text color, background, opacity, and text transform
- Letter spacing, word spacing, and line height
- Alignment and text direction
- Outer margin and inner padding, including individual sides
- Border radius, border, outline, text shadow, and box shadow
- Text decoration

### Geometry, dimension, and depth

- Independent horizontal and vertical scaling with `scaleX` and `scaleY`
- Rotation with `rotate`, `rotateX`, `rotateY`, and `rotateZ`
- Horizontal and vertical skew with `skewX` and `skewY`
- Perspective and depth-shadow effects
- Path-based curved text using an SVG text path
- Transform and curve declarations on word/character token tags

Example:

```text
<xoxe>
  section = cxp
  <text>
    value = "AXT DIMENSION"
    size = 34px
    perspective = 700px
    rotatex = 18deg
    rotatey = -12deg
    depth = 5px
    scaleX = 1.15
    <word value="DIMENSION" curve="42px" />
  </text>
</xoxe>
```

`curve` produces curved text along an SVG path. `scaleX` and `scaleY` control the two axes independently. The 3D appearance is produced with CSS transforms and shadows, not a real 3D mesh.

### Gradients and material treatments

- Linear, radial, and conic CSS gradients
- `flat`, `metallic`, `glow`, `glass`, `liquid`, `wood`, `stone`, `paper`, and `fabric`

Material names are visual CSS treatments, not physical simulations.

### Word and character token declarations

```text
<text>
  value = "Build with AXT CORE"
  <word value="AXT" color="#08FFC8" weight="900" />
  <char value="C" rotate="-8deg" color="#ffffff" />
</text>
```

Important implementation detail: the current parser emits each declared word/character token as a styled output fragment after the base text value. It does not yet search the base value and replace the matching occurrence in place. Character-range selection, all-occurrence matching, and nested styling are not yet implemented. This behavior is intentionally documented so the syntax is not mistaken for a complete inline text editor.

### Local font imports

```text
<xoxe>
  section = cxp
  import font "assets/fonts/AXT-Sans.woff2" as axt-sans
  <text>
    value = "AXT CORE"
    font = axt-sans
  </text>
</xoxe>
```

Supported formats: `.woff2`, `.woff`, `.ttf`, and `.otf`. The host supplies approved `assetRoots`. XOXE blocks path traversal and paths outside those roots, missing or ambiguous files, duplicate aliases, unsupported formats, and font files above 10 MiB. Font CSS is returned for the host to add to its document.

### Inputs, functions, and updates

XOXE supports input declarations and a restricted function runtime. Function bodies currently accept `set` and `update` statements. A value can be referenced with `$name`. Arbitrary JavaScript is never evaluated.

```text
<xoxe>
  section = cxp
  <input name="headline" type="text" value="AXT" />
  <input name="edition" type="number" value="1" />
  <function name="revise" params="next">
    set headline = $next
    update status = ready
  </function>
</xoxe>
```

Input declarations do not automatically create browser controls, and state updates do not automatically trigger a browser re-render. The host is responsible for connecting these pieces to its interface.

## JavaScript integration

```js
import { loadCore, compileXOXE, runXOXE } from "@axt/core";

const project = await loadCore(source, {
  roots: ["./content"],
  assetRoots: ["./project"]
});

project.imports["heading txt"]; // plain source content
project.rendered["heading txt"]; // compiled HTML/SVG
project.xoxe.css; // font-face CSS

const runtime = runXOXE(project.imports["heading txt"]);
runtime.call("revise", { next: "AXT CORE" });
```

The host inserts returned HTML/SVG and font CSS into its output document. XOXE does not execute arbitrary JavaScript from XOXE function bodies.

## Current implementation boundary

Implemented in CORE: named COXTEX integration, XOXE section filtering, text compilation, supported typography and layout properties, transforms and path-based curves, gradient/material rendering, word/character token declarations, local font loading, style validation, input declarations, and restricted function state updates.

Not yet implemented: arbitrary JavaScript execution, general-purpose control-flow syntax, dynamic DOM event wiring, character-range selection, in-place word/character matching, nested style trees, animation timelines, custom multi-segment curve paths, and full physical material simulation. These must not be described as implemented until they are added and tested.

## Testing

The CORE repository runs automated regression tests for the implemented CXP and XOXE behavior. Check the latest GitHub Actions run for the current pass/fail result; historical test counts are not treated as current results. The automated tests verify compiler/runtime output and validation behavior. They do not replace visual browser testing across different browsers and devices.
