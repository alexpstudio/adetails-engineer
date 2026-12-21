import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface LayerRefs {
  hopper: THREE.Group;
  conveyor: THREE.Group;
  platform: THREE.Group;
  guards: THREE.Group;
}

const DEFAULT_CAMERA_POS = new THREE.Vector3(6.4, 4.3, 6.8);
const DEFAULT_TARGET = new THREE.Vector3(0, 1.35, 0);

function buildIndustrialAssembly(scene: THREE.Scene): LayerRefs {
  // Materiais PBR industriais
  const matSteelPainted = new THREE.MeshStandardMaterial({
    color: 0x1d2d44,
    metalness: 0.55,
    roughness: 0.45,
  });
  const matStainless = new THREE.MeshStandardMaterial({
    color: 0xd8dfe6,
    metalness: 0.86,
    roughness: 0.24,
  });
  const matRoller = new THREE.MeshStandardMaterial({
    color: 0xc2cbd4,
    metalness: 0.8,
    roughness: 0.28,
  });
  const matSafetyYellow = new THREE.MeshStandardMaterial({
    color: 0xf5b700,
    metalness: 0.35,
    roughness: 0.4,
  });
  const matDeck = new THREE.MeshStandardMaterial({
    color: 0x2b3440,
    metalness: 0.45,
    roughness: 0.75,
  });
  const matMotorBlue = new THREE.MeshStandardMaterial({
    color: 0x0b4f8c,
    metalness: 0.5,
    roughness: 0.4,
  });
  const matInterlockRed = new THREE.MeshStandardMaterial({
    color: 0xd92626,
    metalness: 0.3,
    roughness: 0.4,
  });
  const matMeshPanel = new THREE.MeshStandardMaterial({
    color: 0x1a2634,
    metalness: 0.5,
    roughness: 0.6,
    transparent: true,
    opacity: 0.38,
    wireframe: false,
  });
  const matMeshWire = new THREE.MeshBasicMaterial({
    color: 0x4b5c70,
    wireframe: true,
    transparent: true,
    opacity: 0.55,
  });

  // 1. Silo / Tremonha cônica em aço inox + pórtico de sustentação
  const hopper = new THREE.Group();
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.35, 32), matStainless);
  cyl.position.set(-0.9, 2.85, 0);
  cyl.castShadow = true;
  hopper.add(cyl);

  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.24, 1.05, 32), matStainless);
  cone.position.set(-0.9, 1.65, 0);
  cone.castShadow = true;
  hopper.add(cone);

  const topRim = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.045, 12, 32), matStainless);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.set(-0.9, 3.52, 0);
  hopper.add(topRim);

  const dischargeFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 24), matStainless);
  dischargeFlange.position.set(-0.9, 1.08, 0);
  hopper.add(dischargeFlange);

  // 4 colunas do pórtico do silo
  const colGeo = new THREE.BoxGeometry(0.11, 2.6, 0.11);
  const colOffsets: [number, number][] = [
    [-1.75, -0.85],
    [-0.05, -0.85],
    [-1.75, 0.85],
    [-0.05, 0.85],
  ];
  for (const [cx, cz] of colOffsets) {
    const col = new THREE.Mesh(colGeo, matSteelPainted);
    col.position.set(cx, 1.3, cz);
    col.castShadow = true;
    hopper.add(col);
  }

  // Travessas do pórtico
  const beamXGeo = new THREE.BoxGeometry(1.82, 0.1, 0.1);
  for (const bz of [-0.85, 0.85]) {
    const beam = new THREE.Mesh(beamXGeo, matSteelPainted);
    beam.position.set(-0.9, 2.25, bz);
    hopper.add(beam);
  }
  const beamZGeo = new THREE.BoxGeometry(0.1, 0.1, 1.82);
  for (const bx of [-1.75, -0.05]) {
    const beam = new THREE.Mesh(beamZGeo, matSteelPainted);
    beam.position.set(bx, 2.25, 0);
    hopper.add(beam);
  }
  scene.add(hopper);

  // 2. Transportador de roletes motorizado
  const conveyor = new THREE.Group();
  const railGeo = new THREE.BoxGeometry(4.1, 0.14, 0.08);
  for (const rz of [-0.48, 0.48]) {
    const rail = new THREE.Mesh(railGeo, matSteelPainted);
    rail.position.set(0.55, 0.85, rz);
    rail.castShadow = true;
    conveyor.add(rail);
  }

  // Pés do transportador
  const legGeo = new THREE.BoxGeometry(0.08, 0.82, 0.08);
  for (const lx of [-1.25, 0.55, 2.35]) {
    for (const lz of [-0.48, 0.48]) {
      const leg = new THREE.Mesh(legGeo, matSteelPainted);
      leg.position.set(lx, 0.41, lz);
      leg.castShadow = true;
      conveyor.add(leg);
    }
  }

  // 11 roletes em aço polido
  const rollerGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.88, 16);
  rollerGeo.rotateX(Math.PI / 2);
  for (let i = 0; i < 11; i++) {
    const roller = new THREE.Mesh(rollerGeo, matRoller);
    roller.position.set(-1.3 + i * 0.37, 0.9, 0);
    roller.castShadow = true;
    conveyor.add(roller);
  }

  // Motorredutor lateral
  const motorBody = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.42, 20), matMotorBlue);
  motorBody.rotation.z = Math.PI / 2;
  motorBody.position.set(2.15, 0.68, 0.72);
  motorBody.castShadow = true;
  conveyor.add(motorBody);

  const gearbox = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.24), matMotorBlue);
  gearbox.position.set(1.85, 0.74, 0.64);
  conveyor.add(gearbox);

  scene.add(conveyor);

  // 3. Plataforma de acesso elevada e guarda-corpo amarelo
  const platform = new THREE.Group();
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.08, 1.3), matDeck);
  deck.position.set(-0.9, 2.25, -1.65);
  deck.receiveShadow = true;
  deck.castShadow = true;
  platform.add(deck);

  // Colunas de apoio da plataforma
  const pColGeo = new THREE.BoxGeometry(0.09, 2.25, 0.09);
  for (const px of [-1.66, -0.14]) {
    const pCol = new THREE.Mesh(pColGeo, matSteelPainted);
    pCol.position.set(px, 1.125, -2.24);
    pCol.castShadow = true;
    platform.add(pCol);
  }

  // Guarda-corpo amarelo (postes + travessas)
  const postGeo = new THREE.CylinderGeometry(0.028, 0.028, 1.05, 10);
  const guardPostCoords: [number, number][] = [
    [-1.68, -2.26],
    [-0.9, -2.26],
    [-0.12, -2.26],
    [-1.68, -1.04],
    [-0.12, -1.04],
  ];
  for (const [gx, gz] of guardPostCoords) {
    const post = new THREE.Mesh(postGeo, matSafetyYellow);
    post.position.set(gx, 2.8, gz);
    platform.add(post);
  }

  // Travessas horizontais do guarda-corpo
  const railBack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.045, 0.045), matSafetyYellow);
  for (const ry of [2.78, 3.3]) {
    const r1 = railBack.clone();
    r1.position.set(-0.9, ry, -2.26);
    platform.add(r1);
  }
  const railSide = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.045, 1.24), matSafetyYellow);
  for (const sx of [-1.68, -0.12]) {
    for (const ry of [2.78, 3.3]) {
      const rs = railSide.clone();
      rs.position.set(sx, ry, -1.65);
      platform.add(rs);
    }
  }

  // Escada lateral inclinada
  const stringerGeo = new THREE.BoxGeometry(0.05, 2.55, 0.1);
  for (const sz of [-2.05, -1.45]) {
    const st = new THREE.Mesh(stringerGeo, matSafetyYellow);
    st.position.set(-2.22, 1.15, sz);
    st.rotation.z = -0.45;
    platform.add(st);
  }
  const stepGeo = new THREE.BoxGeometry(0.18, 0.035, 0.56);
  for (let i = 0; i < 7; i++) {
    const step = new THREE.Mesh(stepGeo, matDeck);
    step.position.set(-2.68 + i * 0.15, 0.28 + i * 0.3, -1.75);
    platform.add(step);
  }

  scene.add(platform);

  // 4. Enclausuramento perimetral NR-12 + porta intertravada
  const guards = new THREE.Group();
  const addFencePanel = (x: number, z: number, width: number, rotY = 0, withInterlock = false) => {
    const panelGroup = new THREE.Group();
    panelGroup.position.set(x, 0, z);
    panelGroup.rotation.y = rotY;

    const framePostGeo = new THREE.BoxGeometry(0.06, 1.55, 0.06);
    for (const fx of [-width / 2, width / 2]) {
      const post = new THREE.Mesh(framePostGeo, matSafetyYellow);
      post.position.set(fx, 0.775, 0);
      panelGroup.add(post);
    }

    const barGeo = new THREE.BoxGeometry(width, 0.05, 0.04);
    for (const fy of [0.16, 1.52]) {
      const bar = new THREE.Mesh(barGeo, matSafetyYellow);
      bar.position.set(0, fy, 0);
      panelGroup.add(bar);
    }

    const meshFill = new THREE.Mesh(new THREE.PlaneGeometry(width - 0.08, 1.3), matMeshPanel);
    meshFill.position.set(0, 0.84, 0);
    panelGroup.add(meshFill);

    const meshGrid = new THREE.Mesh(new THREE.PlaneGeometry(width - 0.08, 1.3, 8, 6), matMeshWire);
    meshGrid.position.set(0, 0.84, 0.005);
    panelGroup.add(meshGrid);

    if (withInterlock) {
      const interlock = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.16, 0.08), matInterlockRed);
      interlock.position.set(width / 2 - 0.08, 1.05, 0.04);
      panelGroup.add(interlock);
    }

    guards.add(panelGroup);
  };

  // Painéis frontais (com porta intertravada próxima ao acionamento)
  addFencePanel(-0.3, 1.18, 2.2, 0, false);
  addFencePanel(1.75, 1.18, 1.7, 0, true);
  // Painéis traseiros (lado do transportador)
  addFencePanel(1.5, -1.05, 2.1, 0, false);
  // Lateral direita
  addFencePanel(2.65, 0.06, 2.2, Math.PI / 2, false);

  scene.add(guards);

  return { hopper, conveyor, platform, guards };
}

export default function MachineViewer3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [showGuards, setShowGuards] = useState(true);
  const [exploded, setExploded] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const layersRef = useRef<LayerRefs | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const explodedTargetRef = useRef(false);

  useEffect(() => {
    explodedTargetRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    if (layersRef.current) {
      layersRef.current.guards.visible = showGuards;
    }
  }, [showGuards]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 420;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x091b33);
    scene.fog = new THREE.Fog(0x091b33, 14, 28);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 60);
    camera.position.copy(DEFAULT_CAMERA_POS);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(DEFAULT_TARGET);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 3.2;
    controls.maxDistance = 15;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;
    controls.autoRotate = false;
    controls.update();
    controlsRef.current = controls;

    // Iluminação industrial 3 pontos
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(6, 10, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x62bef5, 0.75);
    fillLight.position.set(-6, 4, -5);
    scene.add(fillLight);

    // Piso com grade técnica
    const grid = new THREE.GridHelper(16, 24, 0x38a3e8, 0x173257);
    scene.add(grid);

    const layers = buildIndustrialAssembly(scene);
    layersRef.current = layers;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let explodeFactor = 0;
    let animId = 0;

    const renderLoop = () => {
      animId = requestAnimationFrame(renderLoop);
      const target = explodedTargetRef.current ? 1 : 0;
      explodeFactor = reducedMotion ? target : explodeFactor + (target - explodeFactor) * 0.1;

      layers.hopper.position.set(0, explodeFactor * 0.95, 0);
      layers.platform.position.set(0, explodeFactor * 0.5, -explodeFactor * 0.7);
      layers.guards.position.set(0, 0, explodeFactor * 0.85);

      controls.update();
      renderer.render(scene, camera);
    };
    renderLoop();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const resetCamera = () => {
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.copy(DEFAULT_CAMERA_POS);
      controlsRef.current.target.copy(DEFAULT_TARGET);
      controlsRef.current.update();
    }
  };

  return (
    <div className="viewer-3d">
      <div className="viewer-3d__toolbar" role="toolbar" aria-label="Controles do modelo 3D">
        <button
          type="button"
          className={`viewer-3d__btn ${showGuards ? 'is-active' : ''}`}
          onClick={() => setShowGuards((v) => !v)}
          aria-pressed={showGuards}
        >
          {showGuards ? 'Ocultar proteções NR-12' : 'Mostrar proteções NR-12'}
        </button>

        <button
          type="button"
          className={`viewer-3d__btn ${exploded ? 'is-active' : ''}`}
          onClick={() => setExploded((v) => !v)}
          aria-pressed={exploded}
        >
          {exploded ? 'Agrupar conjunto' : 'Vista explodida'}
        </button>

        <button type="button" className="viewer-3d__btn" onClick={resetCamera}>
          Resetar câmera
        </button>
      </div>

      {webglError ? (
        <div className="viewer-3d__fallback">
          <p>
            Seu navegador não conseguiu inicializar o contexto WebGL 3D. Você pode solicitar o
            modelo STEP ou PDF técnico diretamente pela página de contato.
          </p>
        </div>
      ) : (
        <div
          ref={containerRef}
          className="viewer-3d__canvas"
          aria-label="Modelo 3D interativo de conjunto silo com transportador de roletes e proteções NR-12"
        />
      )}

      <div className="viewer-3d__footer">
        <span>Arraste para girar · Role ou faça pinça para zoom · Botão direito para mover</span>
        <span className="viewer-3d__legend">
          <strong>Subconjuntos:</strong> Silo inox · Transportador motorizado · Plataforma NR-12 ·
          Grades com intertravamento
        </span>
      </div>
    </div>
  );
}
