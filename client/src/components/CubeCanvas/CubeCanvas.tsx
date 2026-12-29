import { Component, type ErrorInfo, type ReactNode, useCallback, useState, useRef, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { TransformControls } from '@react-three/drei'
import { Mesh, Vector3 } from 'three';
import { useSearchStore } from '../../store/useSearchStore';
import { getAngleCategory, getSearchTag } from '../../utils/angleDetection';
import { getBlob } from '../../utils/snapshot';
import canvasTexture from '../../assets/images/juliette-jardin-JAkL58H0Xs0-unsplash.jpg'

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(_error: Error): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('WebGL initialization error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-full w-full bg-zinc-900 text-zinc-300 p-4 text-center">
          <p>WebGL initialization failed or is not supported in your environment.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const boxMaterial = [
    <meshStandardMaterial attach="material-0" color={"blue"} key="front"/>,
    <meshStandardMaterial attach="material-1" color={"red"} key="back"/>,
    <meshStandardMaterial attach="material-2" color={"yellow"} key="top"/>,
    <meshStandardMaterial attach="material-3" color={"green"} key="bottom"/>,
    <meshStandardMaterial attach="material-4" color={"orange"} key="right"/>,
    <meshStandardMaterial attach="material-5" color={"purple"} key="left"/>,
]

function CanvasRecorder() {
  const { gl } = useThree()
  const { setCanvas } = useSearchStore()

  useEffect(() => {
    if (gl && gl.domElement) {
      setCanvas(gl.domElement)
    }
  }, [gl, setCanvas])

  return null
}

function CubeMesh() {
  const [mesh, setMesh] = useState<Mesh | null>(null)
  const { setRotation, setQueryModel, canvas, setBlob } = useSearchStore()

  const transformHandler = useCallback(async () => {
    if (mesh){
      const vector = new Vector3()
      mesh.getWorldDirection(vector)
      const angleCategory = getAngleCategory(vector)
      const tagValue = getSearchTag(angleCategory)
      setRotation(tagValue)
      setQueryModel(tagValue)
    }
    const canvasSnapshot = await getBlob(canvas!)
    setBlob(canvasSnapshot!)
  }, [mesh, setRotation, setQueryModel])

  return (
    <>
      {mesh && <TransformControls object={mesh} onMouseUp={transformHandler} enabled={true} mode='rotate' />}
      <mesh ref={setMesh}>
        <boxGeometry args={[2, 2, 2]} />
        {boxMaterial}
      </mesh>
    </>
  );
}

export function CubeCanvas() {  
  return (
    <div className={`w-full h-[80%] max-h-full bg-black relative z-100 triangle-form`} role="region" aria-label="3D Viewport">
      <WebGLErrorBoundary>
        <Canvas
          gl={{ alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
          dpr={[1, 2]}
          camera={{ position: [0, 0, 10], fov: 50 }}
          style={{ background: 'transparent' }}
        >
          <CanvasRecorder />
          <ambientLight intensity={1} />
          <CubeMesh />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
