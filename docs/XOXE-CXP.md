# XOXE for CXP

XOXE is the text styling language used by CXP. COXTEX remains the content container; XOXE is an optional authoring layer for defining how text should look.

## Official pronunciation

**XOXE** is pronounced as one complete English-style word: **کوکس**. Its Latin phonetic spelling is **COXE**. Do not pronounce the name by spelling out the individual letters X-O-X-E. This pronunciation is the official reading used throughout AXT CORE and CXP documentation.

Enable the authoring layer from CORE with:

```xml
<core>
  import xoxe cxp
  import heading txt
</core>
```

Without `import xoxe cxp`, COXTEX entries are ordinary text. The import explicitly opts the project into XOXE syntax.

## XOXT concept

XOXT is the shared kernel concept for individual AXT language sections. Each section can have its own XOXT-based command set and capabilities. CORE and CXP/XOXE are separate sections; this document defines the XOXE commands for CXP and does not claim that a universal XOXT runtime has already been implemented.

## First XOXE text block

A COXTEX file still uses the required physical filename `txt.xtcr` and internal `name` declaration. Its body can contain an XOXE block. The opening and closing tags are always `<xoxe>` and `</xoxe>`; the `section = cxp` declaration inside the block identifies which section-specific XOXE kernel owns it. This marker is independent of the physical file extension, so the same outer tags can be used in other file types with another section marker.

```text
name = heading txt

<xoxe>
  section = cxp
  <text>
    value = "AXT CORE"
    font = "Arial"
    size = 32px
    weight = 700
    stretch = 1.1
    color = "#08FFC8"
    align = center
    decoration = none
  </text>
</xoxe>
```

## Importing local font files

XOXE supports named font imports from files inside the host project's permitted asset roots. Declare font imports inside the `<xoxe>` block, then use the alias as the `font` value:

```text
name = branded heading

<xoxe>
  section = cxp
  import font "assets/fonts/AXT-Sans.woff2" as axt-sans

  <text>
    value = "Welcome to AXT"
    font = axt-sans
    size = 32px
    weight = 700
  </text>
</xoxe>
```

The path is relative to the project asset root supplied by the host, not to an arbitrary machine location. The host must resolve it only inside explicitly allowed asset roots. A path that escapes those roots, is missing, or cannot be read must produce a clear error. XOXE must not fetch remote fonts or silently fall back to an unrelated file.

Supported font file formats:
- `.woff2`
- `.woff`
- `.ttf`
- `.otf`

Rules:
1. Each imported font has one explicit alias introduced by `as`.
2. The alias is used as the value of `font`, for example `font = axt-sans`.
3. Import aliases must be unique within the XOXE document.
4. Font paths must be quoted and use project-relative paths.
5. The host is responsible for making the resolved font asset available to the renderer.
6. A font import does not embed or copy the font into the COXTEX text; it references the project asset.
7. Built-in/system font family names may still be used directly without an import.

## Initial property groups

### Typography
- `font`: built-in font family name or imported font alias
- `size`: text size with an explicit unit
- `weight`: numeric font weight
- `stretch`: horizontal text scale
- `italic`: italic toggle
- `line-height`: line spacing
- `letter-spacing`: character spacing
- `align`: left, center, right, or justify
- `direction`: ltr, rtl, or auto

### Color and material
- `color`: solid color
- `gradient`: linear or radial color gradient
- `material`: flat, liquid, metallic, wood, glass, stone, paper, fabric, or glow
- `material-color`: base tint for a material
- `texture`: named or referenced texture
- `opacity`: 0 through 1

### Shape and decoration
- `decoration`: none, underline, overline, or line-through
- `decoration-color`: decoration color
- `outline`: text outline
- `shadow`: text shadow
- `transform`: uppercase, lowercase, or capitalize
- `symbol`: symbol handling
- `numeric-style`: decimal, grouped, or custom

## Per-word styling

A `<word>` declaration styles a matching whole-word token inside the parent text value. Multiple words can each have independent overrides; properties not specified on a word inherit visually from the parent text style.

```text
<xoxe>
  section = cxp
  <text>
    value = "Welcome to AXT CORE"
    font = Arial
    size = 20px
    color = "#eeeeee"

    <word value="AXT" font="axt-sans" color="#08FFC8" weight="700" />
    <word value="CORE" color="#ffffff" material="metallic" />
  </text>
</xoxe>
```

The current renderer supports font, size, weight, italic, color, background, letter-spacing, line-height, decoration, opacity, stretch, and metallic/glow material treatments on individual words. It escapes text and validates values before producing HTML. Whole-word matching is case-sensitive and does not yet support character ranges or nested styles.

With the JavaScript CORE loader, rendered output is available in `result.rendered[contentName]`; generated font-face CSS is in `result.xoxe.css`.

## Material examples

```text
material = liquid
material-color = "#08FFC8"
```

```text
material = metallic
material-color = "#B8C2CC"
```

```text
material = wood
material-color = "#8B5A2B"
texture = oak
```

Material names describe visual treatments, not guaranteed physical simulation. Liquid, metal, wood, glass, and other looks are rendering styles.

## Rules

1. XOXE is opt-in through the exact CORE statement `import xoxe cxp`.
2. XOXE belongs to CXP text authoring, not to the CORE kernel.
3. COXTEX's `name = ...` declaration remains unchanged.
4. Plain text remains valid. XOXE is not mandatory for ordinary text.
5. Values must be explicit and predictable; unknown properties should be reported rather than silently reinterpreted.
6. The current CORE implementation includes a local font loader, safe font path resolution, style validation, and an HTML renderer for the supported text and per-word properties. Unsupported material treatments remain errors until their renderer is implemented.
