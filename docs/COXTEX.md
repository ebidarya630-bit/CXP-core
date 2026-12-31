# COXTEX + CXP Integration

This document defines how COXTEX should report its work to CXP.

## COXTEX file model

The source filename is always:

~~~text
txt.xtcr
~~~

Different COXTEX content files may share that filename when stored in separate directories. Each content entry has a programmer-chosen name without a file extension.

Example content declaration:

~~~text
name = html txt

Welcome to my website!
# This is a COXTEX comment.
~~~

A CORE source file requests the named content using the agreed import form:

~~~text
import html txt
~~~

The content name (html txt) identifies the COXTEX content. It is not the physical filename.

## Suggested import stages

For an import such as `import html txt`, COXTEX may report these stages:

1. **discover** — locate the content entry named `html txt`.
2. **load** — read the corresponding `txt.xtcr` file.
3. **parse** — interpret the content and ignore comment lines beginning with `#`.
4. **resolve** — provide the resulting text to the requesting CORE source.
5. **complete** — confirm that the import is ready for use.

The stage list is descriptive. CXP must not assign arbitrary percentages to these stages.

## Progress behavior

- If COXTEX knows the number of files or content units to process, it can report completed and total units.
- If the amount of work is not known, it reports the current stage with indeterminate progress.
- If content is found and resolved successfully, the operation completes at 100%.
- If the named content cannot be found or parsed, the operation fails and reports an error.

## Important implementation boundary

COXTEX reports its work. CXP calculates and presents progress. The CORE runtime connects the two.

The final import syntax, path-resolution rules, and runtime callback names must be confirmed against the native CORE implementation before they are treated as executable language syntax.
