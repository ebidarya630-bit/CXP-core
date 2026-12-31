# CXP Specification

CXP is AXT's advanced text-file system. Its purpose is to create, organize, resolve, process, and present professional text content.

## 1. System components

- CXP: the overall advanced text-file system.
- COXTEX: the named text-entry storage format and resolver.
- XOXE CXP: the advanced text programming and rendering engine.
- CORE: a separate language kernel. It parses CORE source and import declarations only.

CXP and XOXE CXP are not enabled by adding import xoxe cxp to the CORE entry file. The host/runtime connects CORE import declarations to the independent CXP-core package.

## 2. COXTEX entry format

Every COXTEX entry is a UTF-8 text file physically named txt.xtcr.

Its first non-empty, non-comment line declares the public name:

    name = hero heading

    Welcome to AXT.

The public name is independent of the directory and filename. Comment lines whose first non-whitespace character is # are omitted from resolved content.

## 3. Resolution

The host supplies allowed search roots. The resolver recursively searches for txt.xtcr entries.

- Exactly one matching declared name: return its content.
- No match: return CXP_NOT_FOUND.
- Multiple matches: return CXP_AMBIGUOUS.
- Missing or invalid name declarations: return a validation error.

The resolver does not infer public names from directories.

## 4. XOXE CXP ownership

Every XOXE section uses the same tags:

    <xoxe>
      section = cxp
      ...
    </xoxe>

section identifies the owning section-specific kernel. The tag names remain the same for all sections.

The official one-word pronunciation of XOXE is کوکس, with Latin phonetic spelling COXE.

## 5. Text processing model

XOXE CXP processes text content and presentation. It intentionally does not provide general-purpose conditionals, loops, or arbitrary JavaScript. Function bodies are restricted to the supported set and update statements.

Character ranges are zero-based and end-exclusive, measured in grapheme clusters. A grapheme cluster may contain multiple Unicode code points, such as a joined emoji or a base character plus a combining mark.

Nested style elements form a style tree. Child styles inherit parent declarations and can override individual properties.

## 6. Output and host responsibilities

XOXE CXP compiles text into HTML/SVG and returns metadata, CSS animation definitions, input declarations, and generated browser binding code. The host is responsible for placing the output in a document, including font-face CSS, and executing the generated binding script when interactive controls are used.

## 7. Security

- Text and attributes are HTML-escaped.
- CSS values are validated before output.
- Font paths must remain inside host-approved asset roots.
- Font formats and file size are restricted.
- XOXE function bodies do not execute arbitrary JavaScript.

## 8. Rendering boundaries

CSS transforms, perspective, and depth shadows provide visual 3D effects. They are not real 3D mesh geometry. Material presets are CSS visual treatments, not physical simulations. These limitations must be stated accurately.

## 9. Versioning

Breaking changes to COXTEX naming, comment handling, resolution behavior, or XOXE syntax require a major version change.
