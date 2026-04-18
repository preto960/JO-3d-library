'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, TransformControls, PerspectiveCamera } from '@react-three/drei'
import { useRef, useState, useEffect } from 'react'
import * as THREE from 'three'
import type { MetalObject } from '@/types/metal-object'
import { Grid3x3 } from 'lucide-react'

interface Scene3DProps {
  objects: MetalObject[]
  selectedObject: string | null
  onObjectSelect: (id: string | null) => void
  onObjectUpdate: (id: string, updates: Partial<MetalObject>) => void
}

export function Scene3D({ objects, selectedObject, onObjectSelect, onObjectUpdate }: Scene3DProps) {
  const [transformMode, setTransformMode] = useState<'translate' | 'rotate' | 'scale'>('translate')
  const [showGrid, setShowGrid] = useState(true)

  return (
    <div className="w-full h-full">
      <Canvas shadows>
        {/* Camera - mirando al centro (Y=0) donde está la cuadrícula */}
        <PerspectiveCamera makeDefault position={[2, 0.5, 3]} fov={50} />

        {/* Lighting */}
        <ambientLight intensity={1.0} />
        <directionalLight
          position={[10, 10, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-10, 10, -5]} intensity={1.0} />
        <pointLight position={[10, -5, 10]} intensity={0.5} />

        {/* Controls */}
        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.05}
          minDistance={1}
          maxDistance={50}
          maxPolarAngle={Math.PI / 2}
        />

        {/* Ground Grid */}
        {showGrid && (
          <Grid
            args={[20, 20]}
            cellSize={0.5}
            cellThickness={0.5}
            cellColor="#6b7280"
            sectionSize={5}
            sectionThickness={1}
            sectionColor="#374151"
            fadeDistance={30}
            fadeStrength={1}
            followCamera={false}
            infiniteGrid
          />
        )}

        {/* Objects */}
        <group>
          {objects.map((obj) => (
            <MetalObject3D
              key={obj.id}
              object={obj}
              isSelected={selectedObject === obj.id}
              onSelect={onObjectSelect}
              onUpdate={onObjectUpdate}
              transformMode={transformMode}
            />
          ))}
        </group>
      </Canvas>

      {/* Transform Mode Controls */}
      <div className="absolute top-4 left-4 flex gap-2 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-2 rounded-lg shadow-lg">
        <button
          onClick={() => setTransformMode('translate')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            transformMode === 'translate'
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
              : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Mover
        </button>
        <button
          onClick={() => setTransformMode('rotate')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            transformMode === 'rotate'
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
              : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Rotar
        </button>
        <button
          onClick={() => setTransformMode('scale')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            transformMode === 'scale'
              ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
              : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          Escalar
        </button>
      </div>

      {/* Grid Toggle Button */}
      <button
        onClick={() => setShowGrid(!showGrid)}
        className={`absolute top-4 right-4 flex items-center gap-2 px-4 py-2 rounded-lg shadow-lg backdrop-blur-sm transition-colors ${
          showGrid
            ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
            : 'bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
        }`}
        title={showGrid ? 'Ocultar cuadrícula' : 'Mostrar cuadrícula'}
      >
        <Grid3x3 className="h-4 w-4" />
        <span className="text-sm font-medium">{showGrid ? 'Cuadrícula' : 'Sin Cuadrícula'}</span>
      </button>
    </div>
  )
}

interface MetalObject3DProps {
  object: MetalObject
  isSelected: boolean
  onSelect: (id: string | null) => void
  onUpdate: (id: string, updates: Partial<MetalObject>) => void
  transformMode: 'translate' | 'rotate' | 'scale'
}

function MetalObject3D({ object, isSelected, onSelect, onUpdate, transformMode }: MetalObject3DProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [transformObject, setTransformObject] = useState<THREE.Object3D | null>(null)

  // Convert position from mm to Three.js units (mm/1000)
  const position = [
    object.position.x / 1000,
    object.position.y / 1000,
    object.position.z / 1000
  ] as [number, number, number]

  // Convert rotation from degrees to radians
  const rotation = [
    THREE.MathUtils.degToRad(object.rotation.x),
    THREE.MathUtils.degToRad(object.rotation.y),
    THREE.MathUtils.degToRad(object.rotation.z)
  ] as [number, number, number]

  // Material properties based on metal type
  const getMetallic = () => {
    switch (object.material) {
      case 'steel': return 0.3
      case 'iron': return 0.2
      case 'aluminum': return 0.25
      default: return 0.1  // Lower metallic for better color visibility
    }
  }

  const getRoughness = () => {
    switch (object.material) {
      case 'steel': return 0.4
      case 'iron': return 0.5
      case 'aluminum': return 0.4
      default: return 0.3  // Lower roughness for shinier, brighter appearance
    }
  }

  // Force material update when color changes
  useEffect(() => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial
      if (material) {
        material.color.set(object.color)
        material.metalness = getMetallic()
        material.roughness = getRoughness()
        material.emissive.set(object.color)
        material.emissiveIntensity = 0.1
        material.needsUpdate = true
      }
    }
  }, [object.color, object.material])

  // Convert dimensions from mm to Three.js units
  const dims = {
    width: (object.dimensions.width || 100) / 1000,
    height: (object.dimensions.height || 20) / 1000,
    depth: (object.dimensions.depth || 20) / 1000,
    radius: (object.dimensions.radius || 10) / 1000,
    length: (object.dimensions.length || 100) / 1000,
    tubeRadius: (object.dimensions.tubeRadius || 5) / 1000,
    thickness: (object.dimensions.thickness || 2) / 1000,
  }

  const handleClick = (e: THREE.Event) => {
    e.stopPropagation()
    onSelect(object.id)
  }

  const handleTransformChange = () => {
    if (!meshRef.current) return

    const mesh = meshRef.current
    const newPosition = mesh.position
    const newRotation = mesh.rotation
    const newScale = mesh.scale

    // Convert back to mm for position
    onUpdate(object.id, {
      position: {
        x: newPosition.x * 1000,
        y: newPosition.y * 1000,
        z: newPosition.z * 1000,
      },
      rotation: {
        x: THREE.MathUtils.radToDeg(newRotation.x),
        y: THREE.MathUtils.radToDeg(newRotation.y),
        z: THREE.MathUtils.radToDeg(newRotation.z),
      },
      scale: {
        x: newScale.x,
        y: newScale.y,
        z: newScale.z,
      },
    })
  }

  // Render different geometries based on type
  const renderGeometry = () => {
    switch (object.type) {
      case 'box':
        return <boxGeometry args={[dims.width, dims.height, dims.depth]} />
      case 'cylinder':
        return <cylinderGeometry args={[dims.radius, dims.radius, dims.length, 32]} />
      case 'torus':
        return <torusGeometry args={[dims.radius, dims.tubeRadius, 16, 100]} />
      case 'tube':
        return (
          <cylinderGeometry 
            args={[
              dims.radius - dims.thickness, 
              dims.radius - dims.thickness, 
              dims.length, 
              32
            ]}
          />
        )
      case 'sphere':
        return <sphereGeometry args={[dims.radius, 32, 32]} />
      default:
        return <boxGeometry args={[dims.width, dims.height, dims.depth]} />
    }
  }

  return (
    <>
      <mesh
        ref={meshRef}
        position={position}
        rotation={rotation}
        scale={[object.scale.x, object.scale.y, object.scale.z]}
        onClick={handleClick}
        onPointerDown={() => setTransformObject(meshRef.current)}
        castShadow
        receiveShadow
      >
        {renderGeometry()}
        <meshStandardMaterial
          color={object.color}
          metalness={getMetallic()}
          roughness={getRoughness()}
          envMapIntensity={0.5}
          emissive={object.color}
          emissiveIntensity={0.1}
        />
      </mesh>

      {isSelected && transformObject && (
        <TransformControls
          object={transformObject}
          mode={transformMode}
          onObjectChange={handleTransformChange}
        />
      )}
    </>
  )
}
