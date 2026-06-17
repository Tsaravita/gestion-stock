// utils.js
export const nodesPositions = {
  'S': { x: 100, y: 250 },
  'A': { x: 250, y: 100 },
  'B': { x: 250, y: 250 },
  'C': { x: 250, y: 400 },
  'D': { x: 450, y: 50 },
  'E': { x: 450, y: 150 },
  'F': { x: 450, y: 350 },
  'G': { x: 450, y: 450 },
  'T': { x: 600, y: 250 }
};

export function buildGraph(arcs, type = 'flot') {
  // arcs : tableau de [from, to, value]
  const nodes = Object.keys(nodesPositions).map(id => ({
    id,
    data: { label: id },
    position: nodesPositions[id],
    style: { backgroundColor: id === 'S' ? '#a5d6a5' : id === 'T' ? '#f9a8a8' : '#fff' }
  }));

  const edges = arcs.map(([source, target, value], idx) => ({
    id: `${source}-${target}-${idx}`,
    source,
    target,
    label: value.toString(),
    type: 'smoothstep',
    style: { stroke: type === 'flot' ? '#2e7d32' : '#1976d2', strokeWidth: 2 },
    labelStyle: { fill: type === 'flot' ? '#2e7d32' : '#1976d2', fontWeight: 'bold' }
  }));

  return { nodes, edges };
}