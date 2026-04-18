export interface MetalObject {
  id: string
  type: 'box' | 'cylinder' | 'torus' | 'sphere' | 'tube' | 'custom'
  materialType: string
  name: string
  position: { x: number; y: number; z: number }
  rotation: { x: number; y: number; z: number }
  scale: { x: number; y: number; z: number }
  dimensions: {
    width?: number
    height?: number
    depth?: number
    radius?: number
    length?: number
    tubeRadius?: number
    thickness?: number
  }
  color: string
  material?: 'steel' | 'iron' | 'aluminum' | 'custom'
}

export type MeasurementUnit = 'mm' | 'cm' | 'm' | 'in'
