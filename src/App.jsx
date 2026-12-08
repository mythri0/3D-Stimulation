import React, { useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import './App.css';
import { Floor } from './components/Floor';
import { Ceiling, ExteriorWalls } from './components/ExteriorWalls';
import { Partitions } from './components/Partitions';
import { Workstations } from './components/Workstations';
import { OfficeDetails } from './components/OfficeDetails';
import { Lighting } from './components/Lighting';
import { CAMERA_VIEWS, CameraRig } from './components/CameraRig';

export default function App() {
  const containerRef = useRef(null);
  const [activeView, setActiveView] = useState('perspective');
  const [viewTrigger, setViewTrigger] = useState(0);
  const [showCeiling, setShowCeiling] = useState(false);
  const [showInfo, setShowInfo] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const selectView = (key) => {
    setActiveView(key);
    setViewTrigger((n) => n + 1);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement && containerRef.current) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div className="app" ref={containerRef}>
      <header className="toolbar">
        <div className="toolbar-title">
          <h1>ISI CHENNAI – 3D ARCHITECTURAL MODEL</h1>
          <span className="version-badge">Version 3.0 · Option 04-R1</span>
        </div>

        <div className="toolbar-controls">
          <div className="view-buttons">
            {Object.entries(CAMERA_VIEWS).map(([key, view]) => (
              <button
                key={key}
                type="button"
                className={`btn ${activeView === key ? 'btn-active' : ''}`}
                onClick={() => selectView(key)}
              >
                {view.label}
              </button>
            ))}
          </div>

          <div className="action-buttons">
            <button
              type="button"
              className="btn"
              onClick={() => selectView('perspective')}
            >
              Reset Camera
            </button>
            <button
              type="button"
              className={`btn ${showCeiling ? 'btn-active' : ''}`}
              onClick={() => setShowCeiling((v) => !v)}
            >
              {showCeiling ? 'Hide Ceiling' : 'Show Ceiling'}
            </button>
            <button
              type="button"
              className={`btn ${showInfo ? 'btn-active' : ''}`}
              onClick={() => setShowInfo((v) => !v)}
            >
              Info
            </button>
            <button type="button" className="btn" onClick={toggleFullscreen}>
              {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            </button>
          </div>
        </div>
      </header>

      <div className="viewport">
        <Canvas
          shadows
          dpr={[1, 2]}
          gl={{ antialias: true, toneMappingExposure: 1.05 }}
          camera={{
            position: CAMERA_VIEWS.perspective.position,
            fov: 42,
            near: 0.1,
            far: 100
          }}
        >
          <color attach="background" args={['#dbe3ec']} />
          <Lighting />
          <Environment preset="city" />

          <group>
            <Floor />
            <ExteriorWalls />
            <Ceiling visible={showCeiling} />
            <Partitions />
            <Workstations />
            <OfficeDetails />
          </group>

          <CameraRig viewKey={activeView} triggerId={viewTrigger} />
        </Canvas>

        {showInfo && (
          <aside className="info-panel">
            <h3>Architectural Summary</h3>
            <ul>
              <li>
                <strong>Source:</strong> Option 04-R1 (LY04)
              </li>
              <li>
                <strong>Area 01:</strong> 9,075 × 5,547 mm (8 Desks)
              </li>
              <li>
                <strong>Area 02:</strong> 8,129 × 6,149 mm (12 Desks)
              </li>
              <li>
                <strong>Total Workstations:</strong> 20 (Ht 750 mm)
              </li>
              <li>
                <strong>Controls:</strong> Left-drag Orbit · Right-drag Pan · Scroll Zoom
              </li>
            </ul>
          </aside>
        )}
      </div>
    </div>
  );
}
