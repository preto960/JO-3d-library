'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import type { MetalObject, MeasurementUnit } from '@/types/metal-object'
export type { MetalObject } from '@/types/metal-object'
import { 
  Box, 
  Cylinder, 
  Torus, 
  Circle,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  RotateCw,
  Save,
  Trash2,
  ChevronDown,
  ChevronUp,
  Wand2,
  Copy,
  FolderOpen,
} from 'lucide-react'
import dynamic from 'next/dynamic'

// Carga solo en cliente: evita mismatch SSR/hidratación con R3F + dynamic().
const Scene3D = dynamic(() => import('@/components/Scene3D').then(mod => ({ default: mod.Scene3D })), {
  ssr: false,
  loading: () => <Scene3DLoadingPlaceholder />,
})

function Scene3DLoadingPlaceholder() {
  return (
    <div className="flex h-full min-h-[500px] items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-gray-900 dark:border-gray-100" />
        <p className="text-gray-600 dark:text-gray-400">Cargando visor 3D...</p>
      </div>
    </div>
  )
}

// Material definitions for Venezuelan blacksmith market
const BLACKSMITH_MATERIALS = {
  tubos_redondos: [
    { name: 'Tubo Redondo 1/2"', diameter: 12.7, thickness: 1.5 },
    { name: 'Tubo Redondo 3/4"', diameter: 19.05, thickness: 2.0 },
    { name: 'Tubo Redondo 1"', diameter: 25.4, thickness: 2.0 },
    { name: 'Tubo Redondo 1 1/2"', diameter: 38.1, thickness: 2.5 },
    { name: 'Tubo Redondo 2"', diameter: 50.8, thickness: 3.0 },
    { name: 'Tubo Redondo 2 1/2"', diameter: 63.5, thickness: 3.0 },
    { name: 'Tubo Redondo 3"', diameter: 76.2, thickness: 4.0 },
    { name: 'Tubo Redondo 4"', diameter: 101.6, thickness: 4.0 },
  ],
  tubos_cuadrados: [
    { name: 'Tubo Cuadrado 1" x 1"', width: 25.4, thickness: 2.0 },
    { name: 'Tubo Cuadrado 1 1/4" x 1 1/4"', width: 31.75, thickness: 2.0 },
    { name: 'Tubo Cuadrado 1 1/2" x 1 1/2"', width: 38.1, thickness: 2.5 },
    { name: 'Tubo Cuadrado 2" x 2"', width: 50.8, thickness: 3.0 },
    { name: 'Tubo Cuadrado 2 1/2" x 2 1/2"', width: 63.5, thickness: 3.0 },
    { name: 'Tubo Cuadrado 3" x 3"', width: 76.2, thickness: 4.0 },
    { name: 'Tubo Cuadrado 4" x 4"', width: 101.6, thickness: 4.0 },
  ],
  tubos_rectangulares: [
    { name: 'Tubo Rect. 2" x 1"', width: 50.8, height: 25.4, thickness: 2.0 },
    { name: 'Tubo Rect. 2" x 1 1/2"', width: 50.8, height: 38.1, thickness: 2.5 },
    { name: 'Tubo Rect. 3" x 1 1/2"', width: 76.2, height: 38.1, thickness: 3.0 },
    { name: 'Tubo Rect. 3" x 2"', width: 76.2, height: 50.8, thickness: 3.0 },
    { name: 'Tubo Rect. 4" x 2"', width: 101.6, height: 50.8, thickness: 3.5 },
    { name: 'Tubo Rect. 4" x 3"', width: 101.6, height: 76.2, thickness: 4.0 },
  ],
  cabillas: [
    { name: 'Cabilla 1/4"', diameter: 6.35 },
    { name: 'Cabilla 3/8"', diameter: 9.525 },
    { name: 'Cabilla 1/2"', diameter: 12.7 },
    { name: 'Cabilla 5/8"', diameter: 15.875 },
    { name: 'Cabilla 3/4"', diameter: 19.05 },
    { name: 'Cabilla 7/8"', diameter: 22.225 },
    { name: 'Cabilla 1"', diameter: 25.4 },
  ],
  perfiles_ipn: [
    { name: 'IPN 80', width: 80, height: 80, thickness: 6.0 },
    { name: 'IPN 100', width: 100, height: 100, thickness: 6.5 },
    { name: 'IPN 120', width: 120, height: 120, thickness: 7.0 },
    { name: 'IPN 140', width: 140, height: 140, thickness: 7.5 },
    { name: 'IPN 160', width: 160, height: 160, thickness: 8.0 },
    { name: 'IPN 180', width: 180, height: 180, thickness: 8.5 },
    { name: 'IPN 200', width: 200, height: 200, thickness: 9.0 },
  ],
  perfiles_upn: [
    { name: 'UPN 80', width: 80, height: 80, thickness: 6.0 },
    { name: 'UPN 100', width: 100, height: 100, thickness: 6.5 },
    { name: 'UPN 120', width: 120, height: 120, thickness: 7.0 },
    { name: 'UPN 140', width: 140, height: 140, thickness: 7.5 },
    { name: 'UPN 160', width: 160, height: 160, thickness: 8.0 },
    { name: 'UPN 180', width: 180, height: 180, thickness: 8.5 },
    { name: 'UPN 200', width: 200, height: 200, thickness: 9.0 },
  ],
  angulos: [
    { name: 'Ángulo 1" x 1"', width: 25.4, height: 25.4, thickness: 3.0 },
    { name: 'Ángulo 1 1/2" x 1 1/2"', width: 38.1, height: 38.1, thickness: 3.5 },
    { name: 'Ángulo 2" x 2"', width: 50.8, height: 50.8, thickness: 4.0 },
    { name: 'Ángulo 2 1/2" x 2 1/2"', width: 63.5, height: 63.5, thickness: 5.0 },
    { name: 'Ángulo 3" x 3"', width: 76.2, height: 76.2, thickness: 6.0 },
    { name: 'Ángulo 4" x 4"', width: 101.6, height: 101.6, thickness: 6.5 },
  ],
  placas_laminas: [
    { name: 'Placa 1/8" (3mm)', thickness: 3.175 },
    { name: 'Placa 3/16" (5mm)', thickness: 4.76 },
    { name: 'Placa 1/4" (6mm)', thickness: 6.35 },
    { name: 'Placa 3/8" (10mm)', thickness: 9.525 },
    { name: 'Placa 1/2" (13mm)', thickness: 12.7 },
    { name: 'Placa 5/8" (16mm)', thickness: 15.875 },
    { name: 'Placa 3/4" (19mm)', thickness: 19.05 },
  ],
  perfiles_c: [
    { name: 'Perfil C 2"', width: 50.8, height: 50.8, thickness: 3.0 },
    { name: 'Perfil C 3"', width: 76.2, height: 76.2, thickness: 4.0 },
    { name: 'Perfil C 4"', width: 101.6, height: 76.2, thickness: 4.5 },
    { name: 'Perfil C 5"', width: 127.0, height: 88.9, thickness: 5.0 },
    { name: 'Perfil C 6"', width: 152.4, height: 101.6, thickness: 5.5 },
  ],
}

function parseMeasurementUnit(u: unknown): MeasurementUnit {
  if (u === 'cm' || u === 'm' || u === 'in') return u
  return 'mm'
}

export default function Home() {
  const [objects, setObjects] = useState<MetalObject[]>([])
  const [selectedObject, setSelectedObject] = useState<string | null>(null)
  const [measurementUnit, setMeasurementUnit] = useState<MeasurementUnit>('mm')
  const [activeTab, setActiveTab] = useState('position')
  const [viewerMounted, setViewerMounted] = useState(false)
  const [materialsCollapsed, setMaterialsCollapsed] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<keyof typeof BLACKSMITH_MATERIALS>('tubos_redondos')
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedStructureType, setSelectedStructureType] = useState<string>('')
  const [allStructures, setAllStructures] = useState<any[]>([])
  const [isLoadingStructures, setIsLoadingStructures] = useState(true)

  type SavedPlanMeta = { id: string; name: string; updatedAt: string; createdAt: string }
  const [savedPlans, setSavedPlans] = useState<SavedPlanMeta[]>([])
  const [libraryPlanId, setLibraryPlanId] = useState<string | undefined>(undefined)
  const [loadedPlanId, setLoadedPlanId] = useState<string | null>(null)
  const [loadedPlanName, setLoadedPlanName] = useState('')
  const [saveDialogOpen, setSaveDialogOpen] = useState(false)
  const [saveName, setSaveName] = useState('')
  const [duplicateDialogOpen, setDuplicateDialogOpen] = useState(false)
  const [duplicateName, setDuplicateName] = useState('')
  const [plansLoading, setPlansLoading] = useState(false)
  const [saveBusy, setSaveBusy] = useState(false)
  const [dupBusy, setDupBusy] = useState(false)

  // Conversion factors to internal units (1 unit = 1 mm)
  const conversionFactors = {
    mm: 1,
    cm: 10,
    m: 1000,
    in: 25.4,
  }

  // Get current conversion factor
  const getConversionFactor = () => conversionFactors[measurementUnit]

  // Create object from selected material
  const createObjectFromMaterial = (materialName: string, material: any) => {
    let objectType: MetalObject['type'] = 'box'
    let dimensions: MetalObject['dimensions'] = {}

    switch (selectedCategory) {
      case 'tubos_redondos':
        objectType = 'cylinder'
        dimensions = {
          radius: material.diameter / 2,
          length: 1000,
          thickness: material.thickness
        }
        break
      case 'tubos_cuadrados':
        objectType = 'box'
        dimensions = {
          width: material.width,
          height: material.width,
          depth: 1000,
          thickness: material.thickness
        }
        break
      case 'tubos_rectangulares':
        objectType = 'box'
        dimensions = {
          width: material.width,
          height: material.height,
          depth: 1000,
          thickness: material.thickness
        }
        break
      case 'cabillas':
        objectType = 'cylinder'
        dimensions = {
          radius: material.diameter / 2,
          length: 1000
        }
        break
      case 'perfiles_ipn':
      case 'perfiles_upn':
        objectType = 'box'
        dimensions = {
          width: material.width,
          height: material.height,
          depth: 1000,
          thickness: material.thickness
        }
        break
      case 'angulos':
        objectType = 'box'
        dimensions = {
          width: material.width,
          height: material.height,
          depth: 1000,
          thickness: material.thickness
        }
        break
      case 'placas_laminas':
        objectType = 'box'
        dimensions = {
          width: 1000,
          height: 1000,
          depth: material.thickness
        }
        break
      case 'perfiles_c':
        objectType = 'box'
        dimensions = {
          width: material.width,
          height: material.height,
          depth: 1000,
          thickness: material.thickness
        }
        break
    }

    const newObject: MetalObject = {
      id: `${objectType}-${Date.now()}`,
      type: objectType,
      materialType: materialName,
      name: materialName,
      position: { x: 0, y: 0, z: 0 },
      rotation: { x: 0, y: 0, z: 0 },
      scale: { x: 1, y: 1, z: 1 },
      dimensions,
      color: '#888888',
      material: 'steel'
    }
    setObjects([...objects, newObject])
    setSelectedObject(newObject.id)
  }

  // Update object position
  const updateObjectPosition = (id: string, axis: 'x' | 'y' | 'z', value: number) => {
    setObjects(objects.map(obj => 
      obj.id === id 
        ? { ...obj, position: { ...obj.position, [axis]: value * getConversionFactor() } }
        : obj
    ))
  }

  // Update object rotation
  const updateObjectRotation = (id: string, axis: 'x' | 'y' | 'z', value: number) => {
    setObjects(objects.map(obj => 
      obj.id === id 
        ? { ...obj, rotation: { ...obj.rotation, [axis]: value } }
        : obj
    ))
  }

  // Update object dimensions
  const updateObjectDimension = (id: string, dimension: string, value: number) => {
    setObjects(objects.map(obj => 
      obj.id === id 
        ? { ...obj, dimensions: { ...obj.dimensions, [dimension]: value * getConversionFactor() } }
        : obj
    ))
  }

  // Update object scale
  const updateObjectScale = (id: string, axis: 'x' | 'y' | 'z', value: number) => {
    setObjects(objects.map(obj => 
      obj.id === id 
        ? { ...obj, scale: { ...obj.scale, [axis]: value } }
        : obj
    ))
  }

  // Delete object
  const deleteObject = (id: string) => {
    setObjects(objects.filter(obj => obj.id !== id))
    if (selectedObject === id) {
      setSelectedObject(null)
    }
  }

  // Get selected object data
  const getSelectedObject = () => objects.find(obj => obj.id === selectedObject)

  // Load all available structures on component mount
  const loadAllStructures = async () => {
    setIsLoadingStructures(true)
    try {
      const response = await fetch('/api/parse-structure')
      const data = await response.json()
      if (data.structures) {
        setAllStructures(data.structures)
      }
    } catch (error) {
      console.error('Error loading structures:', error)
    } finally {
      setIsLoadingStructures(false)
    }
  }

  // Generate structure from selected type
  const generateSelectedStructure = async () => {
    if (!selectedStructureType) return

    setIsGenerating(true)
    try {
      const response = await fetch('/api/parse-structure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          structureType: selectedStructureType
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Error al generar estructura')
      }

      // Create objects from generated structure
      if (data.objects && Array.isArray(data.objects)) {
        const newObjects: MetalObject[] = data.objects.map((obj: any, index: number) => ({
          id: `generated-${selectedStructureType}-${Date.now()}-${index}`,
          type: obj.type || 'box',
          materialType: data.structureName || 'Estructura generada',
          name: obj.name || `Objeto ${index + 1}`,
          position: obj.position || { x: 0, y: 0, z: 0 },
          rotation: obj.rotation || { x: 0, y: 0, z: 0 },
          scale: { x: 1, y: 1, z: 1 },
          dimensions: obj.dimensions || {},
          color: '#888888',
          material: 'steel'
        }))

        // Clear existing objects and add new ones
        setObjects(newObjects)
        setLoadedPlanId(null)
        setLoadedPlanName('')

        // Select the last created object
        if (newObjects.length > 0) {
          setSelectedObject(newObjects[newObjects.length - 1].id)
        }
      }
    } catch (error: any) {
      console.error('Error generating structure:', error)
      alert(`Error: ${error.message}`)
    } finally {
      setIsGenerating(false)
    }
  }

  // Handle structure type selection
  const handleStructureTypeChange = (value: string) => {
    setSelectedStructureType(value)
    // Clear existing objects when changing selection
    setObjects([])
    setSelectedObject(null)
    setLoadedPlanId(null)
    setLoadedPlanName('')
  }

  const fetchPlans = async () => {
    setPlansLoading(true)
    try {
      const r = await fetch('/api/plans')
      const data = await r.json()
      if (!r.ok) throw new Error(data.error || 'No se pudieron listar los planos')
      setSavedPlans(data.plans ?? [])
    } catch (e) {
      console.error(e)
      setSavedPlans([])
    } finally {
      setPlansLoading(false)
    }
  }

  const openSaveDialog = () => {
    if (objects.length === 0) {
      alert('No hay objetos en la escena para guardar.')
      return
    }
    const base = loadedPlanName || objects[0]?.name || 'Mi plano'
    setSaveName(base)
    setSaveDialogOpen(true)
  }

  const saveAsNew = async () => {
    const name = saveName.trim()
    if (!name) return
    setSaveBusy(true)
    try {
      const r = await fetch('/api/plans', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, objects, measurementUnit }),
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data.error || 'Error al guardar')
      setLoadedPlanId(data.plan.id)
      setLoadedPlanName(data.plan.name)
      setLibraryPlanId(data.plan.id)
      setSaveDialogOpen(false)
      await fetchPlans()
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : 'Error al guardar')
    } finally {
      setSaveBusy(false)
    }
  }

  const saveUpdateCurrent = async () => {
    if (!loadedPlanId) return
    const name = saveName.trim()
    if (!name) return
    setSaveBusy(true)
    try {
      const r = await fetch(`/api/plans/${loadedPlanId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, objects, measurementUnit }),
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data.error || 'Error al actualizar')
      setLoadedPlanName(name)
      setSaveDialogOpen(false)
      await fetchPlans()
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : 'Error al actualizar')
    } finally {
      setSaveBusy(false)
    }
  }

  const loadSelectedPlan = async () => {
    if (!libraryPlanId) {
      alert('Seleccioná un plano guardado.')
      return
    }
    setPlansLoading(true)
    try {
      const r = await fetch(`/api/plans/${libraryPlanId}`)
      const data = await r.json()
      if (!r.ok) throw new Error(data.error || 'Error al cargar')
      const p = data.plan
      setObjects((p.objects as MetalObject[]) ?? [])
      setMeasurementUnit(parseMeasurementUnit(p.measurementUnit))
      setLoadedPlanId(p.id)
      setLoadedPlanName(p.name)
      setSelectedObject(null)
      setSelectedStructureType('')
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : 'Error al cargar')
    } finally {
      setPlansLoading(false)
    }
  }

  const openDuplicateDialog = () => {
    if (!libraryPlanId) {
      alert('Seleccioná un plano en el desplegable.')
      return
    }
    const meta = savedPlans.find((p) => p.id === libraryPlanId)
    setDuplicateName(`${meta?.name ?? 'Plano'} (copia)`)
    setDuplicateDialogOpen(true)
  }

  const submitDuplicate = async () => {
    if (!libraryPlanId) return
    const name = duplicateName.trim()
    if (!name) return
    setDupBusy(true)
    try {
      const r = await fetch(`/api/plans/${libraryPlanId}/duplicate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })
      const data = await r.json()
      if (!r.ok) throw new Error(data.error || 'Error al duplicar')
      const p = data.plan
      setObjects((p.objects as MetalObject[]) ?? [])
      setMeasurementUnit(parseMeasurementUnit(p.measurementUnit))
      setLoadedPlanId(p.id)
      setLoadedPlanName(p.name)
      setLibraryPlanId(p.id)
      setDuplicateDialogOpen(false)
      await fetchPlans()
    } catch (e: unknown) {
      alert(e instanceof Error ? e.message : 'Error al duplicar')
    } finally {
      setDupBusy(false)
    }
  }

  // Load structures on component mount
  useEffect(() => {
    loadAllStructures()
  }, [])

  useEffect(() => {
    void fetchPlans()
  }, [])

  useEffect(() => {
    setViewerMounted(true)
  }, [])

  useEffect(() => {
    if (selectedObject) setActiveTab('position')
  }, [selectedObject])

  // Clear all objects
  const clearScene = () => {
    if (objects.length === 0) return
    if (confirm('¿Estás seguro de que quieres limpiar toda la escena? Se eliminarán todos los objetos.')) {
      setObjects([])
      setSelectedObject(null)
      setLoadedPlanId(null)
      setLoadedPlanName('')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                🏗️ JO-3D
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Diseña estructuras metálicas con precisión milimétrica
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-end gap-2">
              {loadedPlanId && (
                <span className="text-xs text-slate-500 dark:text-slate-400 max-w-[200px] truncate" title={loadedPlanName}>
                  Editando: {loadedPlanName}
                </span>
              )}
              <Button variant="outline" size="sm" className="gap-2" onClick={openSaveDialog}>
                <Save className="h-4 w-4" />
                Guardar plano
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Tools and Objects */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader
                className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
                onClick={() => setMaterialsCollapsed(!materialsCollapsed)}
              >
                <CardTitle className="text-lg flex items-center justify-between">
                  Materiales
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    {materialsCollapsed ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                  </Button>
                </CardTitle>
                <CardDescription>Selecciona el tipo de objeto</CardDescription>
              </CardHeader>
              {!materialsCollapsed && (
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="material-category">Categoría</Label>
                    <Select
                      value={selectedCategory}
                      onValueChange={(value: any) => {
                        setSelectedCategory(value)
                        setSelectedMaterial(null)
                      }}
                    >
                      <SelectTrigger id="material-category" className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tubos_redondos">Tubos Redondos</SelectItem>
                        <SelectItem value="tubos_cuadrados">Tubos Cuadrados</SelectItem>
                        <SelectItem value="tubos_rectangulares">Tubos Rectangulares</SelectItem>
                        <SelectItem value="cabillas">Cabillas</SelectItem>
                        <SelectItem value="perfiles_ipn">Perfiles IPN</SelectItem>
                        <SelectItem value="perfiles_upn">Perfiles UPN</SelectItem>
                        <SelectItem value="angulos">Ángulos</SelectItem>
                        <SelectItem value="perfiles_c">Perfiles C</SelectItem>
                        <SelectItem value="placas_laminas">Placas y Láminas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="material-select">Material</Label>
                    <Select
                      value={selectedMaterial ?? undefined}
                      onValueChange={(value) => setSelectedMaterial(value)}
                    >
                      <SelectTrigger id="material-select" className="mt-1">
                        <SelectValue placeholder="Selecciona un material..." />
                      </SelectTrigger>
                      <SelectContent>
                        {BLACKSMITH_MATERIALS[selectedCategory].map((material: any, index: number) => (
                          <SelectItem key={index} value={material.name}>
                            {material.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedMaterial && (
                    <Button
                      className="w-full"
                      onClick={() => {
                        const material = BLACKSMITH_MATERIALS[selectedCategory].find(
                          (m: any) => m.name === selectedMaterial
                        )
                        if (material) {
                          createObjectFromMaterial(selectedMaterial, material)
                        }
                      }}
                    >
                      Agregar {selectedMaterial}
                    </Button>
                  )}

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                    <div className="mb-3">
                      <Label htmlFor="structure-type">Estructura Prediseñada</Label>
                      {isLoadingStructures ? (
                        <div className="flex items-center gap-2 text-sm text-slate-500 mt-1">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-500"></div>
                          Cargando estructuras...
                        </div>
                      ) : (
                        <Select
                          value={selectedStructureType || undefined}
                          onValueChange={handleStructureTypeChange}
                        >
                          <SelectTrigger id="structure-type" className="mt-1">
                            <SelectValue placeholder="Selecciona una estructura..." />
                          </SelectTrigger>
                          <SelectContent>
                            {allStructures.map((structure) => (
                              <SelectItem key={structure.id} value={structure.id}>
                                {structure.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>

                    {selectedStructureType && (
                      <Button
                        className="w-full"
                        onClick={generateSelectedStructure}
                        disabled={isGenerating}
                      >
                        {isGenerating ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            Generando...
                          </>
                        ) : (
                          <>
                            <Wand2 className="h-4 w-4 mr-2" />
                            Generar {allStructures.find(s => s.id === selectedStructureType)?.name}
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>

            {/* Objects List */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Objetos en Escena
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-normal text-slate-500">
                      {objects.length}
                    </span>
                    {objects.length > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                        onClick={clearScene}
                        title="Limpiar escena"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {objects.length === 0 ? (
                    <p className="text-sm text-slate-500 text-center py-8">
                      No hay objetos. Agrega uno desde el panel de herramientas.
                    </p>
                  ) : (
                    objects.map(obj => (
                      <div
                        key={obj.id}
                        className={`p-3 rounded-lg cursor-pointer transition-all ${
                          selectedObject === obj.id
                            ? 'bg-slate-200 dark:bg-slate-800 border-2 border-slate-400'
                            : 'bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-slate-300'
                        }`}
                        onClick={() => setSelectedObject(obj.id)}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            {getObjectIcon(obj.type)}
                            <div>
                              <p className="font-medium text-sm">{obj.name}</p>
                              <p className="text-xs text-slate-500">{obj.type}</p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950"
                            onClick={(e) => {
                              e.stopPropagation()
                              deleteObject(obj.id)
                            }}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Measurement Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Configuración</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="unit">Unidad de Medida</Label>
                  <Select 
                    value={measurementUnit} 
                    onValueChange={(value: any) => setMeasurementUnit(value)}
                  >
                    <SelectTrigger id="unit">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mm">Milímetros (mm)</SelectItem>
                      <SelectItem value="cm">Centímetros (cm)</SelectItem>
                      <SelectItem value="m">Metros (m)</SelectItem>
                      <SelectItem value="in">Pulgadas (in)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FolderOpen className="h-5 w-5" />
                  Planos guardados
                </CardTitle>
                <CardDescription>Cargá, duplicá o guardá desde el botón superior.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {plansLoading && savedPlans.length === 0 ? (
                  <p className="text-sm text-slate-500">Cargando biblioteca…</p>
                ) : savedPlans.length === 0 ? (
                  <p className="text-sm text-slate-500">Todavía no hay planos. Guardá uno con &quot;Guardar plano&quot;.</p>
                ) : (
                  <>
                    <div>
                      <Label htmlFor="saved-plan-select">Plano</Label>
                      <Select
                        value={libraryPlanId ?? undefined}
                        onValueChange={(v) => setLibraryPlanId(v)}
                      >
                        <SelectTrigger id="saved-plan-select" className="mt-1 w-full max-w-full">
                          <SelectValue placeholder="Elegí un plano…" />
                        </SelectTrigger>
                        <SelectContent>
                          {savedPlans.map((p) => (
                            <SelectItem
                              key={p.id}
                              value={p.id}
                              title={`${p.name} · ${new Date(p.updatedAt).toLocaleString()}`}
                            >
                              {p.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button type="button" variant="secondary" size="sm" onClick={() => void loadSelectedPlan()} disabled={!libraryPlanId || plansLoading}>
                        Abrir en escena
                      </Button>
                      <Button type="button" variant="outline" size="sm" className="gap-1" onClick={openDuplicateDialog} disabled={!libraryPlanId}>
                        <Copy className="h-4 w-4" />
                        Duplicar…
                      </Button>
                      <Button type="button" variant="ghost" size="sm" onClick={() => void fetchPlans()}>
                        Refrescar lista
                      </Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Panel - 3D Viewer and Controls */}
          <div className="lg:col-span-2 space-y-4">
            {/* 3D Scene */}
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div className="relative h-[500px] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-900 dark:to-slate-800">
                  {viewerMounted ? (
                    <Scene3D
                      objects={objects}
                      selectedObject={selectedObject}
                      onObjectSelect={setSelectedObject}
                      onObjectUpdate={(id, updates) => {
                        setObjects(objects.map(obj => 
                          obj.id === id ? { ...obj, ...updates } : obj
                        ))
                      }}
                    />
                  ) : (
                    <Scene3DLoadingPlaceholder />
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Object Properties Panel */}
            {getSelectedObject() && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    Propiedades: {getSelectedObject()?.name}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-auto h-8 w-8 p-0"
                      onClick={() => setSelectedObject(null)}
                    >
                      ✕
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="position">Posición</TabsTrigger>
                      <TabsTrigger value="rotation">Rotación</TabsTrigger>
                      <TabsTrigger value="dimensions">Dimensiones</TabsTrigger>
                      <TabsTrigger value="material">Material</TabsTrigger>
                    </TabsList>

                    {/* Position Tab */}
                    <TabsContent value="position" className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>X ({measurementUnit})</Label>
                          <Input
                            type="number"
                            value={Math.round(getSelectedObject()!.position.x / getConversionFactor())}
                            onChange={(e) => updateObjectPosition(
                              getSelectedObject()!.id, 
                              'x', 
                              parseFloat(e.target.value) || 0
                            )}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label>Y ({measurementUnit})</Label>
                          <Input
                            type="number"
                            value={Math.round(getSelectedObject()!.position.y / getConversionFactor())}
                            onChange={(e) => updateObjectPosition(
                              getSelectedObject()!.id, 
                              'y', 
                              parseFloat(e.target.value) || 0
                            )}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label>Z ({measurementUnit})</Label>
                          <Input
                            type="number"
                            value={Math.round(getSelectedObject()!.position.z / getConversionFactor())}
                            onChange={(e) => updateObjectPosition(
                              getSelectedObject()!.id, 
                              'z', 
                              parseFloat(e.target.value) || 0
                            )}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateObjectPosition(
                            getSelectedObject()!.id, 
                            'x', 
                            (getSelectedObject()!.position.x / getConversionFactor()) - 10
                          )}
                        >
                          <ArrowLeft className="h-4 w-4 mr-1" />
                          -X
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateObjectPosition(
                            getSelectedObject()!.id, 
                            'y', 
                            (getSelectedObject()!.position.y / getConversionFactor()) + 10
                          )}
                        >
                          <ArrowUp className="h-4 w-4 mr-1" />
                          +Y
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateObjectPosition(
                            getSelectedObject()!.id, 
                            'x', 
                            (getSelectedObject()!.position.x / getConversionFactor()) + 10
                          )}
                        >
                          +X
                          <ArrowRight className="h-4 w-4 ml-1" />
                        </Button>
                        <div></div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateObjectPosition(
                            getSelectedObject()!.id, 
                            'y', 
                            (getSelectedObject()!.position.y / getConversionFactor()) - 10
                          )}
                        >
                          <ArrowDown className="h-4 w-4 mr-1" />
                          -Y
                        </Button>
                        <div></div>
                      </div>
                    </TabsContent>

                    {/* Rotation Tab */}
                    <TabsContent value="rotation" className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <Label>X (grados)</Label>
                          <Input
                            type="number"
                            value={Math.round(getSelectedObject()!.rotation.x)}
                            onChange={(e) => updateObjectRotation(
                              getSelectedObject()!.id, 
                              'x', 
                              parseFloat(e.target.value) || 0
                            )}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label>Y (grados)</Label>
                          <Input
                            type="number"
                            value={Math.round(getSelectedObject()!.rotation.y)}
                            onChange={(e) => updateObjectRotation(
                              getSelectedObject()!.id, 
                              'y', 
                              parseFloat(e.target.value) || 0
                            )}
                            className="mt-1"
                          />
                        </div>
                        <div>
                          <Label>Z (grados)</Label>
                          <Input
                            type="number"
                            value={Math.round(getSelectedObject()!.rotation.z)}
                            onChange={(e) => updateObjectRotation(
                              getSelectedObject()!.id, 
                              'z', 
                              parseFloat(e.target.value) || 0
                            )}
                            className="mt-1"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateObjectRotation(
                            getSelectedObject()!.id, 
                            'x', 
                            getSelectedObject()!.rotation.x + 45
                          )}
                        >
                          <RotateCw className="h-4 w-4 mr-1" />
                          Rotar X
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateObjectRotation(
                            getSelectedObject()!.id, 
                            'y', 
                            getSelectedObject()!.rotation.y + 45
                          )}
                        >
                          <RotateCw className="h-4 w-4 mr-1" />
                          Rotar Y
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateObjectRotation(
                            getSelectedObject()!.id, 
                            'z', 
                            getSelectedObject()!.rotation.z + 45
                          )}
                        >
                          <RotateCw className="h-4 w-4 mr-1" />
                          Rotar Z
                        </Button>
                      </div>
                    </TabsContent>

                    {/* Dimensions Tab */}
                    <TabsContent value="dimensions" className="space-y-4">
                      <DimensionInputs
                        object={getSelectedObject()!}
                        measurementUnit={measurementUnit}
                        onUpdate={updateObjectDimension}
                      />
                    </TabsContent>

                    {/* Material Tab */}
                    <TabsContent value="material" className="space-y-4">
                      <div>
                        <Label>Material</Label>
                        <Select
                          value={getSelectedObject()!.material}
                          onValueChange={(value) => {
                            setObjects(objects.map(obj => 
                              obj.id === selectedObject 
                                ? { ...obj, material: value as any }
                                : obj
                            ))
                          }}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="steel">Acero</SelectItem>
                            <SelectItem value="iron">Hierro</SelectItem>
                            <SelectItem value="aluminum">Aluminio</SelectItem>
                            <SelectItem value="custom">Personalizado</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Color</Label>
                        <Input
                          type="color"
                          value={getSelectedObject()!.color}
                          onChange={(e) => {
                            setObjects(objects.map(obj => 
                              obj.id === selectedObject 
                                ? { ...obj, color: e.target.value }
                                : obj
                            ))
                          }}
                          className="mt-1 h-10"
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 dark:bg-slate-950/80 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
            <p>JO-3D - Diseño Profesional</p>
            <p>{objects.length} objetos en escena</p>
            <p>Visor 3D interactivo - Arrastra para rotar, scroll para zoom</p>
          </div>
        </div>
      </footer>

      <Dialog open={saveDialogOpen} onOpenChange={setSaveDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Guardar plano</DialogTitle>
            <DialogDescription>
              Elegí el nombre en la biblioteca. Si estás editando un plano cargado, podés actualizarlo o guardar una copia nueva.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-2">
            <Label htmlFor="save-plan-name">Nombre</Label>
            <Input
              id="save-plan-name"
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder="Ej. Portón cochera"
            />
          </div>
          <DialogFooter className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => setSaveDialogOpen(false)} disabled={saveBusy}>
              Cancelar
            </Button>
            {loadedPlanId ? (
              <>
                <Button type="button" variant="secondary" onClick={() => void saveAsNew()} disabled={saveBusy}>
                  {saveBusy ? '…' : 'Guardar como copia nueva'}
                </Button>
                <Button type="button" onClick={() => void saveUpdateCurrent()} disabled={saveBusy}>
                  {saveBusy ? '…' : 'Actualizar este plano'}
                </Button>
              </>
            ) : (
              <Button type="button" onClick={() => void saveAsNew()} disabled={saveBusy}>
                {saveBusy ? '…' : 'Guardar'}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={duplicateDialogOpen} onOpenChange={setDuplicateDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Duplicar plano</DialogTitle>
            <DialogDescription>
              Se crea un registro nuevo con los mismos objetos y te lo abre en la escena para que lo modifiques sin pisar el original.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2 py-2">
            <Label htmlFor="dup-plan-name">Nombre del duplicado</Label>
            <Input
              id="dup-plan-name"
              value={duplicateName}
              onChange={(e) => setDuplicateName(e.target.value)}
            />
          </div>
          <DialogFooter className="gap-2">
            <Button type="button" variant="outline" onClick={() => setDuplicateDialogOpen(false)} disabled={dupBusy}>
              Cancelar
            </Button>
            <Button type="button" onClick={() => void submitDuplicate()} disabled={dupBusy}>
              {dupBusy ? 'Creando…' : 'Crear copia'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Helper component for dimension inputs
function DimensionInputs({ 
  object, 
  measurementUnit, 
  onUpdate 
}: { 
  object: MetalObject
  measurementUnit: string
  onUpdate: (id: string, dimension: string, value: number) => void 
}) {
  const conversionFactors = { mm: 1, cm: 10, m: 1000, in: 25.4 }
  const factor = conversionFactors[measurementUnit as keyof typeof conversionFactors] || 1

  const renderInput = (label: string, dimension: string, value?: number) => {
    if (value === undefined) return null
    return (
      <div>
        <Label>{label} ({measurementUnit})</Label>
        <Input
          type="number"
          value={Math.round(value / factor)}
          onChange={(e) => onUpdate(object.id, dimension, parseFloat(e.target.value) || 0)}
          className="mt-1"
        />
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {renderInput('Ancho', 'width', object.dimensions.width)}
      {renderInput('Alto', 'height', object.dimensions.height)}
      {renderInput('Profundidad', 'depth', object.dimensions.depth)}
      {renderInput('Radio', 'radius', object.dimensions.radius)}
      {renderInput('Longitud', 'length', object.dimensions.length)}
      {renderInput('Radio del Tubo', 'tubeRadius', object.dimensions.tubeRadius)}
      {renderInput('Grosor', 'thickness', object.dimensions.thickness)}
    </div>
  )
}

// Helper function to get icon for object type
function getObjectIcon(type: MetalObject['type']) {
  switch (type) {
    case 'box':
      return <Box className="h-5 w-5 text-slate-600 dark:text-slate-400" />
    case 'cylinder':
      return <Cylinder className="h-5 w-5 text-slate-600 dark:text-slate-400" />
    case 'torus':
      return <Torus className="h-5 w-5 text-slate-600 dark:text-slate-400" />
    case 'tube':
      return <Circle className="h-5 w-5 text-slate-600 dark:text-slate-400" />
    case 'sphere':
      return <Circle className="h-5 w-5 text-slate-600 dark:text-slate-400" />
    default:
      return <Box className="h-5 w-5 text-slate-600 dark:text-slate-400" />
  }
}
