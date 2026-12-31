# CXP Specification

**Name:** CXP  
**Expansion:** CORE X Progress  
**Parent ecosystem:** AXT CORE  
**Purpose:** Standard progress reporting for CORE operations and packages.

## 1. Operation lifecycle

Every reportable operation follows this lifecycle:

- `pending`: created but not started.
- `running`: work is actively being performed.
- `completed`: all required work succeeded.
- `failed`: the operation stopped because of an error.

A completed operation is the only state that may report a final 100%.

## 2. Progress calculation

When the runtime knows the total amount of work:

~~~text
percentage = floor(completed_units / total_units * 100)
~~~

Constraints:

- `total_units` must be greater than zero.
- `completed_units` must be between zero and `total_units`.
- The displayed value must be clamped to 0–100.
- The runtime must not estimate progress from elapsed time.
- The runtime must not report 100% before the operation is completed.

When the total is unknown, CXP uses an indeterminate state. It must not display a made-up percentage.

## 3. Stage reporting

An operation may expose named stages. Suggested stage names include:

- `discover`
- `load`
- `parse`
- `resolve`
- `connect`
- `ready`

These names describe work; they do not imply fixed percentage ranges. A runtime may expose a stage label while keeping the overall percentage indeterminate.

## 4. Event contract

A CXP progress event should contain:

| Field | Meaning |
|---|---|
| `operation` | Stable identifier for the operation |
| `label` | Human-readable operation name |
| `status` | pending, running, completed, or failed |
| `stage` | Current stage, if applicable |
| `completed` | Completed work units, if measurable |
| `total` | Total work units, if known |
| `percentage` | Derived percentage, otherwise null |
| `message` | Optional short status detail |
| `error` | Error detail when status is failed |

The event is a conceptual contract. The final native CORE syntax and concrete field types must match the CORE runtime.

## 5. Multiple operations

When several imports run as part of one parent operation, the runtime may report each child operation separately or aggregate them.

An aggregate percentage is valid only when the runtime has meaningful totals for every included child operation. Unknown child totals must not be silently treated as zero or guessed.

## 6. User-interface guidance

Recommended display:

- Known total: progress bar + percentage + current stage.
- Unknown total: animated indeterminate indicator + current stage.
- Completed: 100% + completion label.
- Failed: error state + concise reason.

The UI should remain small and consistent across CORE tools.

## 7. Runtime responsibilities

The CORE runtime owns the progress lifecycle and event delivery. Packages such as COXTEX report work through the runtime contract; they should not each invent a separate progress system.

## 8. Versioning

The CXP contract will use semantic versioning:

- MAJOR: incompatible event or lifecycle changes.
- MINOR: backward-compatible capabilities.
- PATCH: clarifications and compatible corrections.

The first public release should be tagged only after the native runtime adapter and tests are available.
