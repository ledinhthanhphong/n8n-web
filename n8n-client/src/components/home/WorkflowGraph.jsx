import { memo } from "react";
import { CheckCircle2 } from "lucide-react";

import { WORKFLOW_GRAPH } from "../../configs/constants";

export const GraphNode = ({ node }) => {
  const { x, y, width, title, subtitle, icon: Icon, color } = node;

  return (
    <g className="workflow-graph__node" transform={`translate(${x} ${y})`} color={color}>
      <rect className="workflow-graph__node-card" width={width} height="64" rx="14" />
      <rect className="workflow-graph__node-badge" x="12" y="14" width="36" height="36" rx="10" />
      <Icon x="21" y="23" size={18} />
      <text className="workflow-graph__node-title" x="58" y="29">
        {title}
      </text>
      <text className="workflow-graph__node-subtitle" x="58" y="46">
        {subtitle}
      </text>
      <circle className="workflow-graph__node-port" cy="32" r="4" />
      <circle className="workflow-graph__node-port" cx={width} cy="32" r="4" />
    </g>
  );
};

export const GraphEdge = ({ edge }) => (
  <g>
    <path className="workflow-graph__edge" d={edge.path} />
    <path className="workflow-graph__edge-flow" d={edge.path} />
    <circle className="workflow-graph__pulse" r="4">
      <animateMotion dur="2.4s" begin={edge.delay} repeatCount="indefinite" path={edge.path} />
    </circle>
  </g>
);

const WorkflowGraph = ({ graph = WORKFLOW_GRAPH }) => (
  <div className="workflow-graph" aria-hidden="true">
    <div className="workflow-graph__header">
      <span className="workflow-graph__dot workflow-graph__dot--red" />
      <span className="workflow-graph__dot workflow-graph__dot--yellow" />
      <span className="workflow-graph__dot workflow-graph__dot--green" />
      <span className="workflow-graph__filename">{graph.fileName}</span>
      <span className="workflow-graph__status">Active</span>
    </div>

    <div className="workflow-graph__canvas">
      <svg className="workflow-graph__svg" viewBox="0 0 566 400">
        {graph.edges.map((edge) => (
          <GraphEdge key={edge.id} edge={edge} />
        ))}
        {graph.nodes.map((node) => (
          <GraphNode key={node.id} node={node} />
        ))}
      </svg>

      <div className="workflow-graph__toast">
        <CheckCircle2 size={14} />
        {graph.message}
      </div>
    </div>
  </div>
);

export default memo(WorkflowGraph);
