# ForgeJSON Pipeline Specification

Version: 1.0

## 1. Overview

The ForgeJSON Pipeline Specification defines a portable JSON document format for describing data transformation pipelines.

A pipeline consists of nodes and directed edges. This specification defines the structure and semantics of the document, but does not define execution behavior.

## 2. Terminology

- Pipeline: A JSON document conforming to this specification.
- Node: A unit in the pipeline graph.
- Input node: A node representing pipeline input.
- Step node: A node that references a transformation utility.
- Output node: A node representing pipeline output.
- Edge: A directed connection between nodes.
- Utility: A named transformation referenced by a step.

## 3. Top-Level Structure

```json
{
  "kind": "forgejson.pipeline",
  "version": "1.0",
  "nodes": [],
  "edges": []
}
```

Required fields:

| Field | Type | Description |
| --- | --- | --- |
| `kind` | string | Must be `"forgejson.pipeline"`. |
| `version` | string | Must be `"1.0"` for this version of the specification. |
| `nodes` | array | Pipeline nodes. |
| `edges` | array | Directed connections between nodes. |

Optional fields:

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Stable pipeline identifier. |
| `inputs` | array | Optional named input values. |
| `settings` | object | Implementation-specific settings. |
| `metadata` | object | Extension metadata. |

## 4. Nodes

Every node must include:

```json
{
  "id": "node-id",
  "type": "input"
}
```

Valid node types are:

- `input`
- `step`
- `output`

Nodes may include `name` and `metadata`.

## 5. Step Nodes

Step nodes reference a utility:

```json
{
  "id": "pick",
  "type": "step",
  "utility": "structure.pick-fields",
  "args": {}
}
```

Step fields:

| Field | Required | Description |
| --- | --- | --- |
| `id` | yes | Node identifier. |
| `type` | yes | Must be `"step"`. |
| `utility` | yes | Utility identifier. |
| `args` | no | Utility-specific arguments. |
| `name` | no | Human-readable name. |
| `metadata` | no | Extension metadata. |

The specification does not validate utility existence or utility argument schemas.

## 6. Edges

Edges define directed data flow:

```json
{
  "from": "input",
  "to": "pick"
}
```

Each edge must include `from` and `to`.

## 7. Inputs

Top-level inputs may provide named input values:

```json
{
  "inputs": [
    {
      "id": "source-json",
      "name": "Source JSON",
      "value": {}
    }
  ]
}
```

Input values may be any valid JSON value.

## 8. Metadata And Settings

`metadata` and `settings` are intentionally flexible and may contain arbitrary JSON-compatible values.

Implementations may use these fields for indexing, display, storage, or vendor-specific behavior. Consumers must not assume metadata changes execution semantics unless their implementation explicitly defines that behavior.

## 9. Validation Rules

A valid pipeline must:

- Include all required top-level fields.
- Use `kind: "forgejson.pipeline"`.
- Use `version: "1.0"`.
- Use only valid node types.
- Include `utility` on every step node.
- Use edges with `from` and `to`.
- Avoid unknown fields outside the allowed public structure.

The JSON Schema enforces the structural contract. Implementations may add semantic validation, such as checking that edge endpoints reference existing node IDs.

## 10. Execution Model

Execution is non-normative and intentionally undefined.

Implementations may execute pipelines sequentially, as a DAG, through streaming, in a hosted runtime, or through a custom engine. This specification describes the document format only.

## 11. Versioning

The pipeline format uses semantic versioning:

- `1.0`: current stable format.
- `1.x`: backward-compatible additions.
- `2.0`: breaking changes.

The npm package version is independent from the pipeline document version.

## 12. Extensibility

The specification allows custom utilities, vendor extensions through metadata and settings, and utility-specific argument objects.

Future versions may introduce groups, conditions, branching, or richer graph semantics.

## 13. Conformance

A document conforms to this specification when it validates against the JSON Schema and follows the structural rules described here.

Conformance does not imply that a specific runtime can execute every referenced utility.
