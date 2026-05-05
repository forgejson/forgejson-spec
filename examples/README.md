# ForgeJSON Pipeline Examples

These examples are valid ForgeJSON Pipeline Spec documents. They are meant to be small, inspectable starting points for common JSON transformation workflows.

## JSON to CSV examples

- [`json-to-csv.json`](./json-to-csv.json) - convert a JSON array into CSV-ready output. Try it online: [JSON to CSV](https://forgejson.com/tools/json-to-csv).
- [`json-to-csv-nested.json`](./json-to-csv-nested.json) - flatten nested order records into readable CSV columns. Try it online: [Nested JSON to CSV](https://forgejson.com/tools/json-to-csv-nested).
- [`api-json-to-csv.json`](./api-json-to-csv.json) - export useful records from an API response wrapper. Try it online: [API JSON to CSV](https://forgejson.com/tools/api-json-to-csv).
- [`table-json-to-records.json`](./table-json-to-records.json) - convert columns-and-rows table JSON exports into normal record arrays. Try it online: [Table JSON to Records](https://forgejson.com/tools/table-json-to-records).

## Flatten JSON examples

- [`flatten-json.json`](./flatten-json.json) - flatten a nested customer profile into dotted path keys. Try it online: [Flatten JSON](https://forgejson.com/tools/flatten-json).
- [`flatten-json-for-csv.json`](./flatten-json-for-csv.json) - flatten nested order records into CSV-ready columns. Try it online: [Flatten JSON for CSV](https://forgejson.com/tools/flatten-json-for-csv).
- [`flatten-json-api-response.json`](./flatten-json-api-response.json) - flatten a realistic API response for debugging, docs, or QA review. Try it online: [Flatten JSON API Example](https://forgejson.com/tools/flatten-json-api-example).
- [`unflatten-json.json`](./unflatten-json.json) - rebuild nested JSON from flat dotted keys. Try it online: [Unflatten JSON](https://forgejson.com/tools/unflatten-json).

## Compare JSON examples

- [`json-diff.json`](./json-diff.json) - compare before/after JSON and produce a structured change report. Try it online: [JSON Diff](https://forgejson.com/tools/json-diff).
- [`compare-json-files.json`](./compare-json-files.json) - compare small config files by changed path. Try it online: [Compare JSON Files](https://forgejson.com/tools/compare-json-files).
- [`api-json-diff.json`](./api-json-diff.json) - detect API response contract drift. Try it online: [API JSON Diff](https://forgejson.com/tools/api-json-diff).
- [`find-json-changes.json`](./find-json-changes.json) - find changed paths between two payload versions. Try it online: [Find JSON Changes](https://forgejson.com/tools/find-json-changes).

## Cleanup examples

- [`clean-json.json`](./clean-json.json)
- [`remove-null-json.json`](./remove-null-json.json) - remove null fields from a webhook payload. Try it online: [Remove Null Values from JSON](https://forgejson.com/tools/remove-null-json).

## Other examples

- [`contract-validation.json`](./contract-validation.json)
- [`json-validator.json`](./json-validator.json) - validate a JSON payload against an expected schema. Try it online: [JSON Validator](https://forgejson.com/tools/json-validator).
- [`rename-keys.json`](./rename-keys.json)
- [`tabular-operations.json`](./tabular-operations.json)
