# CXP Specification

**Project:** CXP-Core  
**Ecosystem:** AXT CORE  
**Purpose:** Named-text content exchange through COXTEX entries.

## XOXE name and pronunciation

The official one-word pronunciation of **XOXE** is **کوکس**. Its Latin phonetic spelling is **COXE**. The name is spoken as a complete word, not letter by letter.

CXP defines the contract between a CORE source file and text content stored separately from that source.

## 1. COXTEX entry

A COXTEX entry is a UTF-8 text file whose physical filename is always:

```text
txt.xtcr
```

The first non-empty, non-comment line must be a name declaration:

```text
name = html txt
```

The declared name is the entry's public identifier. It is not derived from the directory name or physical filename.

## 2. Content body

All lines after the declaration form the content body, except comment lines. A comment line is any line whose first non-whitespace character is `#`.

Comment lines are omitted from the resolved content. Other lines, including blank lines, are preserved.

## 3. Import request

A CORE source requests a COXTEX entry by writing an import statement inside its `<core>` root:

```xml
<core>
  import html txt
</core>
```

The name is the complete remainder of the import line after the `import ` keyword. Names may contain spaces.

## 4. Search and resolution

The host provides an ordered list of search roots. The resolver recursively searches those roots for files named `txt.xtcr`.

- Exactly one matching declared name: return its content.
- No matching declared name: fail with a not-found error.
- More than one matching declared name: fail with an ambiguity error.

The resolver must not search outside the supplied roots, follow network locations, or infer names from paths.

## 5. CORE integration boundary

CORE owns parsing the import statements and invoking CXP. CXP owns the COXTEX entry format and name-resolution rules. The host owns the allowed search roots.

The reference integration is implemented in the AXT CORE repository as `loadCore(source, { roots })`.

## 6. Versioning

CXP format changes should be versioned. Changes to entry naming, comment handling, or import resolution that break existing content require a major version change.

## 7. XOXE text styling extension

XOXE is the optional programming and execution engine for CXP. CXP/COXTEX remains the simple name-and-plain-text layer; XOXE owns the advanced text engine and its code-driven behavior. CORE enables it with the exact statement `import xoxe cxp`. This statement is an extension switch, not a request to resolve a COXTEX entry named "xoxe cxp".

XOXE defines typography, dimensions and stretch, alignment and direction, symbols and numeric formatting, solid and gradient colors, text decoration, outline and shadow, and material treatments.

### 7.1 Local font imports

Inside an `<xoxe>` block, a font file can be registered under an alias:

```text
<xoxe>
  import font "assets/fonts/AXT-Sans.woff2" as axt-sans
  <text>
    value = "AXT CORE"
    font = axt-sans
  </text>
</xoxe>
```

The path is relative to an asset root explicitly supplied by the host. Supported formats are `.woff2`, `.woff`, `.ttf`, and `.otf`. Font aliases must be unique within the XOXE document and are referenced by the `font` property.

The host must restrict resolution to approved local asset roots. Missing files, unsupported formats, duplicate aliases, and paths escaping those roots are errors. Remote font fetching is not part of this specification. Font imports reference project assets; they do not embed or copy font bytes into COXTEX content.

The detailed XOXE design is in [docs/XOXE-CXP.md](docs/XOXE-CXP.md).

The CORE repository currently implements an initial XOXE compiler, safe runtime, validator, local font resolver, and HTML/SVG renderer for the documented subset. General control flow, arbitrary JavaScript, dynamic DOM event wiring, character-range selection, and full physical material simulation remain outside the current implementation.
