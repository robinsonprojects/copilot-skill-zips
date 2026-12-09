# Dashboard input contract

Supply one JSON object. Use the configuration format to build an artifact and the original two-array snapshot format when exchanging ontology records.

| Common key | Value |
| --- | --- |
| `mode` | `ontology` or `geography` |
| `title` | Meaningful title |
| `scope` | Selected workflow, audience, period, locations or other applicable scope |
| `coverage` | Human-readable coverage, exclusions and evidence limits |
| `fictional` | Boolean. Set true only for requested synthetic examples. |

## Relationship map

Add `snapshot` containing exactly `entities` and `relationships`, and `relationshipWarnings` mapping relationship IDs to meaningful warnings. Use an empty warnings object only when no relationship in scope needs a source-availability or conflict warning after review. Keep warnings outside the original snapshot format. The builder automatically flags competing same-subject/predicate/scope claims with different objects when any of those claims asserts exclusivity; the source authority and scope still require human judgment.

| Record | Required fields | Optional fields |
| --- | --- | --- |
| Entity | `id`, `name`, `type`, `definition`, `evidence` | `aliases` (array), `question`, `review` |
| Relationship | `id`, `subject`, `predicate`, `object`, `scope`, `status`, `reason`, `evidence` | `exclusive` (Boolean), `question`, `review` |

IDs are lowercase ASCII letters, digits, dots, underscores and hyphens, start with a letter/digit and are unique within their record kind. Endpoints reference entity IDs. Status is one of `verified`, `corroborated`, `inferred`, `hypothesized`, `disputed` or `rejected`. Two different, actually independent, known origins support corroboration. The script checks the origin labels, not their actual independence.

An evidence item contains `source` (exact plain-text title or supplied label), `locator`, `date` (observation date as YYYY-MM-DD or Unknown), `origin` (independent source or Unknown), `excerpt` and optional supplied `sha256`. A human review contains `by`, `date` (known YYYY-MM-DD), `decision` (`approved` or `declined`) and `note`. Every record has at least one evidence item. A recorded human approval does not change evidence strength.

The default map uses available verified/corroborated links without review warnings. Under-review links draw as dashed lines in an explicit review or all-records view. Rejected and human-declined links remain in records and never draw. The graph switches to a focused neighborhood when more than nine concepts match, with the number shown and the total visible above it. Search, record selection and pagination provide access to the full bounded result. For crowded views, read complete predicates and evidence in Records. A visual chain does not prove causation, identity, ownership or downstream impact.

## Geographic map

Add `locations` (array) and optionally `boundaries` (array). Do not supply a relationship snapshot in this mode.

- Each location has `id`, `name`, `category`, `summary` and `evidence` using the fields above. Provide either `coordinates` as [longitude, latitude] WGS84 numbers, or `unmappedReason` as text. Capture the locator supporting the specific coordinate. Use an approved generalized location if supplied and label it as generalized.
- Each boundary has `name`, `evidence` and `geometry` containing `type` and `coordinates` in GeoJSON Polygon or MultiPolygon form. Each ring must have at least four positions including a repeated closing point. Use valid, simplified, supplied shapes appropriate to the requested extent. Use a regional extent. The display is an offline coordinate plot with an approximate regional projection, not a street basemap, area measurement or navigation tool.
- Pin labels can overlap in dense areas. Choose a useful regional extent or categories and use the record list for exact access. Locations sharing a plotted coordinate share one pin. Repeatedly activating it moves through the records at that point. Unmapped records stay in the list.
