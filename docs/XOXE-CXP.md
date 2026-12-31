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

Word declarations now find and style every standalone matching occurrence in the base text. Matching is case-sensitive and treats letters, numbers, and underscore as word characters. Character ranges use zero-based, end-exclusive UTF-16 string indexes. Ranges must remain inside the source text and cannot overlap. Nested token trees are not implemented.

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

Input declarations compile to HTML text, number, and checkbox controls. The compileXOXE result includes a browserScript field. The host must execute this generated script once to update text nodes marked with bind and dispatch xoxe:change events. runXOXE exposes render(), a live html getter, and a live state getter so set/update changes can be rendered again. The generated browser script is restricted compiler output, not arbitrary user JavaScript.

### Timelines and custom SVG paths

```text
<xoxe>
  section = cxp
  <timeline name="fade" duration="1.5s" timing="ease-in-out" iterations="2">
    <keyframe at="0%" opacity="0" />
    <keyframe at="100%" opacity="1" />
  </timeline>
  <text animation="fade">
    value = "AXT CORE"
  </text>
  <text>
    value = "Curved AXT"
    path = "M 10 105 C 80 0 300 0 410 105"
  </text>
</xoxe>
```

Timeline names must be unique. Duration must be positive and use ms or s. Timing supports linear, ease, ease-in, ease-out, and ease-in-out. At least two unique keyframe percentages from 0% through 100% are required. The compiler emits CSS @keyframes. SVG path data is validated and limited to 2000 characters.

### Character-range styling

```text
<text>
  value = "ABCDE"
  <char start="1" end="4" color="red" />
</text>
```

Indexes are zero-based and end-exclusive, so BCD receives the style. Ranges cannot overlap or exceed the source text. Indexes are UTF-16 code units, not grapheme clusters.

### Binding text to inputs

```text
<input name="headline" type="text" value="AXT" />
<text bind="headline">
  value = "$headline"
</text>
```

The input name must exist in the same XOXE CXP compilation scope. The host executes the returned browserScript to wire browser input events to bound text nodes. The script dispatches an xoxe:change event containing name and value.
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

Implemented in CORE: named COXTEX integration, XOXE section filtering, text compilation, supported typography and layout properties, transforms and SVG path curves, gradients/material treatments, in-place whole-word matching, character-range styling, local font loading, CSS animation timelines, generated browser input controls, browserScript input wiring, state updates and re-rendering, and validation.

Intentionally excluded from XOXE CXP: general-purpose conditionals, loops, and arbitrary JavaScript. These are not text capabilities. Function bodies remain restricted to set and update statements.

Still outside this text engine: actual 3D mesh geometry, nested style trees, physical material simulation, and full grapheme-cluster-aware character indexing. CSS transforms are visual 3D effects, not true mesh geometry.

## Testing

The CORE repository runs automated regression tests for the implemented CXP and XOXE behavior. Check the latest GitHub Actions run for the current pass/fail result; historical test counts are not treated as current results. The automated tests verify compiler/runtime output and validation behavior. They do not replace visual browser testing across different browsers and devices.
