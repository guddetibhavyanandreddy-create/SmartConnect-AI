import React, { useEffect, useState } from 'react';

const OrchestrationVisualizer = ({ activeCat }) => {
  const [packetPosition, setPacketPosition] = useState(0);

  // Animate payload packets along path
  useEffect(() => {
    const interval = setInterval(() => {
      setPacketPosition((prev) => (prev + 2) % 100);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    { id: 'restaurant', label: 'Restaurant AI', x: 80, y: 70, color: '#e11d48', badge: 'SOMMELIER' },
    { id: 'pharmacy', label: 'Pharmacy AI', x: 320, y: 70, color: '#4f46e5', badge: 'RX_BOT' },
    { id: 'hospital', label: 'Hospital AI', x: 350, y: 200, color: '#0ea5e9', badge: 'CARE_BOT' },
    { id: 'garage', label: 'Garage AI', x: 320, y: 330, color: '#ea580c', badge: 'GEAR_BOT' },
    { id: 'salon', label: 'Salon AI', x: 80, y: 330, color: '#db2777', badge: 'STYLE_BOT' },
    { id: 'gym', label: 'Gym AI', x: 50, y: 200, color: '#7c3aed', badge: 'FLEX_BOT' }
  ];

  const centerNode = { label: 'SmartConnect Core', x: 200, y: 200 };

  return (
    <div style={{ width: '100%', height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      
      {/* Decorative Rotating Radar Ring */}
      <div style={{
        position: 'absolute',
        width: '280px',
        height: '280px',
        borderRadius: '50%',
        border: '1px dashed rgba(99, 102, 241, 0.12)',
        animation: 'rotate-ring 60s linear infinite',
        pointerEvents: 'none'
      }}></div>

      <svg width="100%" height="100%" viewBox="0 0 400 400" style={{ overflow: 'visible' }}>
        
        {/* Connection Paths */}
        {nodes.map((node) => {
          const isActive = activeCat === node.id;
          
          return (
            <g key={node.id}>
              {/* Glow background line */}
              <line
                x1={centerNode.x}
                y1={centerNode.y}
                x2={node.x}
                y2={node.y}
                stroke={isActive ? node.color : 'rgba(255,255,255,0.03)'}
                strokeWidth={isActive ? 3 : 1}
                strokeLinecap="round"
                opacity={isActive ? 0.35 : 1}
                style={{
                  filter: isActive ? `drop-shadow(0 0 8px ${node.color})` : 'none',
                  transition: 'all 0.4s ease'
                }}
              />

              {/* Pulsing connection dashed line */}
              <line
                x1={centerNode.x}
                y1={centerNode.y}
                x2={node.x}
                y2={node.y}
                stroke={isActive ? node.color : 'rgba(255,255,255,0.06)'}
                strokeWidth={isActive ? 1.5 : 1}
                strokeDasharray="4 6"
                className="node-line"
                style={{ transition: 'all 0.4s ease' }}
              />

              {/* Payload Packet */}
              {isActive && (
                <circle
                  r="3.5"
                  fill="#ffffff"
                  cx={centerNode.x + (node.x - centerNode.x) * (packetPosition / 100)}
                  cy={centerNode.y + (node.y - centerNode.y) * (packetPosition / 100)}
                  style={{
                    filter: `drop-shadow(0 0 6px ${node.color})`
                  }}
                />
              )}
            </g>
          );
        })}

        {/* Center Node (SmartConnect Orchestration Engine) */}
        <g>
          {/* breathing background glow circle */}
          <circle
            cx={centerNode.x}
            cy={centerNode.y}
            r="32"
            fill="rgba(99, 102, 241, 0.05)"
            stroke="rgba(99, 102, 241, 0.2)"
            strokeWidth="1"
            className="pulsing-node"
          />
          <circle
            cx={centerNode.x}
            cy={centerNode.y}
            r="22"
            fill="#09090f"
            stroke="var(--color-primary)"
            strokeWidth="1.5"
            style={{ filter: 'drop-shadow(0 0 12px rgba(99, 102, 241, 0.3))' }}
          />
          <circle
            cx={centerNode.x}
            cy={centerNode.y}
            r="6"
            fill="#ffffff"
          />
        </g>

        {/* Branching Nodes */}
        {nodes.map((node) => {
          const isActive = activeCat === node.id;
          
          return (
            <g key={node.id} style={{ cursor: 'pointer' }}>
              {/* Outer glow ring */}
              <circle
                cx={node.x}
                cy={node.y}
                r="16"
                fill="rgba(13, 13, 21, 0.85)"
                stroke={isActive ? node.color : 'rgba(255,255,255,0.08)'}
                strokeWidth={isActive ? 1.5 : 1}
                style={{
                  filter: isActive ? `drop-shadow(0 0 6px ${node.color}44)` : 'none',
                  transition: 'all 0.4s ease'
                }}
              />
              
              {/* Center Dot */}
              <circle
                cx={node.x}
                cy={node.y}
                r="5"
                fill={isActive ? node.color : 'rgba(255,255,255,0.2)'}
                style={{ transition: 'all 0.4s ease' }}
              />

              {/* Text label */}
              <text
                x={node.x}
                y={node.y - 24}
                textAnchor="middle"
                fill={isActive ? '#ffffff' : 'var(--text-secondary)'}
                style={{
                  fontSize: '9.5px',
                  fontWeight: isActive ? 700 : 500,
                  fontFamily: 'var(--font-sans)',
                  transition: 'all 0.4s ease'
                }}
              >
                {node.label}
              </text>

              {/* Status Badge */}
              <text
                x={node.x}
                y={node.y - 34}
                textAnchor="middle"
                fill={isActive ? node.color : 'var(--text-tertiary)'}
                style={{
                  fontSize: '8px',
                  fontWeight: 700,
                  fontFamily: 'var(--font-mono)',
                  letterSpacing: '0.05em',
                  transition: 'all 0.4s ease'
                }}
              >
                {node.badge}
              </text>
            </g>
          );
        })}

      </svg>

      <style>{`
        @keyframes rotate-ring {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

    </div>
  );
};

export default OrchestrationVisualizer;
