export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

export interface PipelineMetadata {
  [key: string]: JsonValue;
}

export interface InputNode {
  id: string;
  type: "input";
  name?: string;
  metadata?: PipelineMetadata;
}

export interface StepNode {
  id: string;
  type: "step";
  utility: string;
  name?: string;
  args?: Record<string, JsonValue>;
  metadata?: PipelineMetadata;
}

export interface OutputNode {
  id: string;
  type: "output";
  name?: string;
  metadata?: PipelineMetadata;
}

export type PipelineNode = InputNode | StepNode | OutputNode;

export interface PipelineEdge {
  from: string;
  to: string;
}

export interface PipelineInput {
  id: string;
  name?: string;
  value?: JsonValue;
}

export interface PipelineSettings {
  [key: string]: JsonValue;
}

export interface ForgeJsonPipeline {
  kind: "forgejson.pipeline";
  version: "1.0";
  nodes: PipelineNode[];
  edges: PipelineEdge[];
  id?: string;
  inputs?: PipelineInput[];
  settings?: PipelineSettings;
  metadata?: PipelineMetadata;
}
