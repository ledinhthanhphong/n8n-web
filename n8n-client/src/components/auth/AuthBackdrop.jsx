import { AUTH_BACKDROP_GRAPHS } from "../../configs/constants";
import { GraphEdge, GraphNode } from "../home/WorkflowGraph";

/* Decorative workflows that run into and out of the auth card. */
const AuthBackdrop = () =>
  AUTH_BACKDROP_GRAPHS.map(({ side, nodes, edges }) => (
    <svg
      key={side}
      className={`auth-backdrop auth-backdrop--${side} home-reveal`}
      viewBox="0 0 420 520"
      aria-hidden="true"
    >
      {edges.map((edge) => (
        <GraphEdge key={edge.id} edge={edge} />
      ))}
      {nodes.map((node) => (
        <GraphNode key={node.id} node={node} />
      ))}
    </svg>
  ));

export default AuthBackdrop;
