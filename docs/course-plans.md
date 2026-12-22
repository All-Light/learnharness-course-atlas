# Course plans and progress

**Current** means the latest published plan in force this term. An older plan
can still be current if UU has published nothing newer. **Upcoming** plans
take effect in a later term. The selector lists amendments separately and
keeps archived versions accessible. It uses the publisher inventory even
when a download failed. Missing text is identified on the page. A different
plan never supplies that text.

Opening a course from search honours the version in My courses. Choosing
another version previews it. **Follow this version** changes the enrolment.
On an older enrolled plan, **Switch?** goes straight to the current plan.
An existing lesson keeps its own reference.

## Stored references

The version key is the syllabus filename stem without the language. For
example, `se/uu/5AK250@2026-HT` names the original and
`se/uu/5AK250@2026-HT.v2` names the first amendment. Legacy records never
recorded which variant was displayed. Reading an unsuffixed enrolment or
session therefore gives it variant 1. Its existing outcome keys stay valid.
The next ordinary save persists the variant. A null term still follows the
default until a plan is chosen.

Switching copies marks by outcome wording after Unicode NFC normalisation,
case folding to lower case and collapsing whitespace. The destination's own
marks take precedence. Existing marks stay on each version, so switching back
restores them. Original prose without individual outcome IDs has no marks.

## Catalogue and language

Programmes and course packages are read-only catalogue entries, including
any already in My courses. Their course lists will follow in a later update.
Discontinued courses remain searchable and existing enrolments still work.

The catalogue description appears alongside the plan. If a section has no
English text, the page labels the Swedish original from the same version.
The plugin does not translate official text.

For the optional UU regression tests, set `ATLAS_TEST_ROOT` to an absolute
course-atlas checkout containing `data/` before running `npm test`.
