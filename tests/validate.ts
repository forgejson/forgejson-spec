import Ajv from "ajv";
import addFormats from "ajv-formats";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const schemaPath = path.join(rootDir, "schema", "pipeline.schema.json");
const examplesDir = path.join(rootDir, "examples");

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const schema = JSON.parse(fs.readFileSync(schemaPath, "utf-8"));
const validate = ajv.compile(schema);

function assertValid(name: string, value: unknown): void {
  if (!validate(value)) {
    throw new Error(`${name} should be valid:\n${ajv.errorsText(validate.errors)}`);
  }
}

function assertInvalid(name: string, value: unknown): void {
  if (validate(value)) {
    throw new Error(`${name} should be invalid`);
  }
}

for (const file of fs.readdirSync(examplesDir).filter((item) => item.endsWith(".json"))) {
  const data = JSON.parse(fs.readFileSync(path.join(examplesDir, file), "utf-8"));
  assertValid(file, data);
}

const minimal = {
  kind: "forgejson.pipeline",
  version: "1.0",
  nodes: [],
  edges: []
};

assertValid("minimal pipeline", minimal);

assertValid("optional id", {
  ...minimal,
  id: "pipeline-1"
});

assertValid("custom metadata and settings", {
  ...minimal,
  metadata: {
    owner: "docs",
    priority: 1,
    enabled: true,
    labels: ["public", "spec"],
    nested: {
      stable: true
    }
  },
  settings: {
    onError: "stop",
    vendorOption: {
      preserveIntermediateOutputs: false
    }
  }
});

assertValid("arbitrary step args", {
  ...minimal,
  nodes: [
    {
      id: "step-1",
      type: "step",
      utility: "vendor.custom",
      args: {
        expression: "$.items[*]",
        limit: 10,
        flags: ["a", "b"],
        options: {
          strict: false
        }
      }
    }
  ]
});

assertInvalid("invalid kind", {
  ...minimal,
  kind: "forgejson.workflow"
});

assertInvalid("invalid version", {
  ...minimal,
  version: "2.0"
});

assertInvalid("invalid node type", {
  ...minimal,
  nodes: [
    {
      id: "group",
      type: "group"
    }
  ]
});

assertInvalid("step missing utility", {
  ...minimal,
  nodes: [
    {
      id: "step-1",
      type: "step"
    }
  ]
});

assertInvalid("unknown root field", {
  ...minimal,
  runtime: "forgejson"
});

assertInvalid("edge missing from", {
  ...minimal,
  edges: [
    {
      to: "output"
    }
  ]
});

assertInvalid("edge missing to", {
  ...minimal,
  edges: [
    {
      from: "input"
    }
  ]
});

console.log("All pipeline spec validation tests passed");
