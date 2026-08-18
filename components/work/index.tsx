import { RingBuffer } from "./ring-buffer";
import { LsmTree } from "./lsm-tree";
import { BinPacking } from "./bin-packing";
import { AgentGraph } from "./agent-graph";

/**
 * Maps a work slug to its interactive explainer. A slug with no entry simply
 * renders no diagram, so adding a project never breaks the page.
 */
const DIAGRAMS: Record<string, () => JSX.Element> = {
  blitzqueue: RingBuffer,
  clatterdb: LsmTree,
  cloudplay: BinPacking,
  pythia: AgentGraph,
};

export function WorkDiagram({ slug }: { slug: string }) {
  const Diagram = DIAGRAMS[slug];
  if (!Diagram) return null;
  return <Diagram />;
}
