import React from 'react';
import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';

const nodePositions = {
  'S': { x: 50, y: 250 },
  'A': { x: 200, y: 100 },
  'B': { x: 200, y: 200 },
  'C': { x: 200, y: 300 },
  'D': { x: 350, y: 50 },
  'E': { x: 350, y: 150 },
  'F': { x: 350, y: 250 },
  'G': { x: 350, y: 350 },
  'T': { x: 500, y: 200 }
};

const FlowGraph = ({ arcs, title, type }) => {
  let arcList = arcs;
  if (arcs && arcs.length > 0 && arcs[0].from !== undefined) {
    arcList = arcs.map(a => [a.from, a.to, a.flow]);
  }

  const nodes = Object.keys(nodePositions).map(id => ({
    id,
    data: { label: id },
    position: nodePositions[id],
    style: {
      backgroundColor: id === 'S' ? '#c8e6c9' : (id === 'T' ? '#ffcdd2' : '#e3f2fd'),
      borderRadius: '50%',
      width: 40,
      height: 40,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      border: '1px solid #555'
    }
  }));

  const edges = arcList.map(([source, target, value], idx) => ({
    id: `${source}-${target}-${idx}`,
    source,
    target,
    label: value.toString(),
    type: 'smoothstep',
    animated: true,
    style: { stroke: type === 'flot' ? '#2e7d32' : '#1976d2', strokeWidth: 2 },
    labelStyle: { fill: type === 'flot' ? '#2e7d32' : '#1976d2', fontWeight: 'bold' }
  }));

  return (
    <div style={{ height: 400, border: '1px solid #ccc', borderRadius: 8, marginBottom: 20 }}>
      <div style={{ textAlign: 'center', fontWeight: 'bold', padding: '5px' }}>{title}</div>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};

export default FlowGraph;