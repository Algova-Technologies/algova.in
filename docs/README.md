# Documentation

Each Algova repo keeps its own docs here, in git, next to the code they describe.

| What | Where | Rule |
|---|---|---|
| Work to do (features, bugs, status) | GitHub Issues of this repo | One issue per piece of work |
| Requirements for a feature | `docs/specs/NNN-short-name.md` | Write before building anything non-trivial; link it from the issue |
| Decisions and the reasons for them | `docs/adr/NNNN-short-name.md` | One decision per file. Never rewrite an accepted ADR: add a new one and mark the old one `Superseded by NNNN` |
| What changed | `CHANGELOG.md` | One line under `Unreleased` per user-visible or schema change |
| How to work in this repo (people and AI) | `CLAUDE.md` | Commands, conventions, invariants; links to ADRs |
| Point-in-time reports | `docs/reports/` | Dated snapshots, never updated |

Decisions that span repos live in the repo that owns them (schema and API rules: `algova_webapp_api`; trading rules: `algova_live_engine`). Other repos link to them.

## ADR template

```markdown
# NNNN. Title

- Status: Accepted | Superseded by NNNN
- Date: YYYY-MM-DD

## Context
Why a decision was needed.

## Decision
What we do now.

## Consequences
What this rules in or out; what every change must respect.
```

## Spec template

```markdown
# NNN. Feature name

- Status: Draft | Approved | Built
- Issue: #NN

## Problem
Who needs this and why.

## Requirements
- Numbered, testable rules.

## Acceptance criteria
- [ ] Observable checks that prove it works.

## Out of scope
What this does not do.
```
