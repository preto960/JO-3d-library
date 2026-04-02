import { NextRequest, NextResponse } from 'next/server'

// All structure types in a single list with their IDs and display names
const STRUCTURE_TYPES = [
  { id: 'puerta_simple', name: 'Puerta Simple', category: 'Puertas' },
  { id: 'puerta_con_travesanos', name: 'Puerta con Travesaños', category: 'Puertas' },
  { id: 'puerta_ventana', name: 'Puerta con Ventana', category: 'Puertas' },
  { id: 'puerta_doble', name: 'Puerta Doble', category: 'Puertas' },
  { id: 'puerta_corrediza', name: 'Puerta Corrediza', category: 'Puertas' },
  { id: 'porton_abatible', name: 'Portón Abatible', category: 'Portones' },
  { id: 'porton_corredizo', name: 'Portón Corredizo', category: 'Portones' },
  { id: 'cancel_corredizo', name: 'Cancel Corredizo', category: 'Canceles' },
  { id: 'cancel_telescopico', name: 'Cancel Telescópico', category: 'Canceles' },
  { id: 'cancel_basculante', name: 'Cancel Basculante', category: 'Canceles' },
  { id: 'cancel_cuadros', name: 'Cancel a Cuadros', category: 'Canceles' },
  { id: 'baranda_simple', name: 'Baranda Simple', category: 'Barandas' },
  { id: 'baranda_con_barrotes', name: 'Baranda con Barrotes', category: 'Barandas' },
  { id: 'baranda_recta', name: 'Baranda Recta', category: 'Barandas' },
  { id: 'baranda_angular', name: 'Baranda Angular', category: 'Barandas' },
  { id: 'baranda_balcon', name: 'Baranda de Balcón', category: 'Barandas' },
  { id: 'escalera_simple', name: 'Escalera Simple', category: 'Escaleras' },
  { id: 'escalera_caracol', name: 'Escalera de Caracol', category: 'Escaleras' },
  { id: 'escalera_madera', name: 'Escalera Mixta', category: 'Escaleras' },
  { id: 'escalera_exterior', name: 'Escalera Exterior', category: 'Escaleras' },
  { id: 'escalera_helice', name: 'Escalera en Hélice', category: 'Escaleras' },
  { id: 'reja_ventana', name: 'Reja de Ventana', category: 'Rejas' },
  { id: 'reja_decorativa', name: 'Reja Decorativa', category: 'Rejas' },
  { id: 'reja_seguridad', name: 'Reja de Seguridad', category: 'Rejas' },
  { id: 'reja_balcon', name: 'Reja de Balcón', category: 'Rejas' },
  { id: 'techo_simple', name: 'Techo Simple', category: 'Techos' },
  { id: 'techo_dos_aguas', name: 'Techo Dos Aguas', category: 'Techos' },
  { id: 'techo_corredizo', name: 'Techo Corredizo', category: 'Techos' },
  { id: 'pergola_simple', name: 'Pérgola Simple', category: 'Pérgolas' },
  { id: 'pergola_adosada', name: 'Pérgola Adosada', category: 'Pérgolas' },
  { id: 'pergola_autoportante', name: 'Pérgola Autoportante', category: 'Pérgolas' },
  { id: 'pergola_toldo', name: 'Pérgola para Toldo', category: 'Pérgolas' },
  { id: 'mezannina_simple', name: 'Mezannina Simple', category: 'Mezanninas' },
  { id: 'mezannina_con_baranda', name: 'Mezannina con Baranda', category: 'Mezanninas' },
  { id: 'soporte_ac', name: 'Soporte Aire Acondicionado', category: 'Soportes' },
  { id: 'soporte_tanque', name: 'Soporte de Tanque', category: 'Soportes' },
  { id: 'estructura_soporte', name: 'Estructura de Soporte', category: 'Soportes' },
  { id: 'marco', name: 'Marco', category: 'Marcos' },
  { id: 'macetero', name: 'Macetero', category: 'Decorativos' },
  { id: 'fuente', name: 'Fuente', category: 'Decorativos' },
  { id: 'arco', name: 'Arco Decorativo', category: 'Decorativos' },
  { id: 'cama', name: 'Cama Metálica', category: 'Muebles' },
  { id: 'mesa', name: 'Mesa Metálica', category: 'Muebles' },
  { id: 'silla', name: 'Silla Metálica', category: 'Muebles' },
  { id: 'estante', name: 'Estante/Rack', category: 'Muebles' },
  { id: 'gondola', name: 'Góndola Metálica', category: 'Muebles' },
  { id: 'exhibidor', name: 'Exhibidor', category: 'Muebles' },
  { id: 'perchero', name: 'Perchero', category: 'Muebles' },
  { id: 'cerca_perimetral', name: 'Cerca Perimetral', category: 'Cercas' },
  { id: 'cerramiento_balcon', name: 'Cerramiento de Balcón', category: 'Cercas' },
  { id: 'fachada', name: 'Fachada Metálica', category: 'Cercas' },
  { id: 'marquesina', name: 'Marquesina', category: 'Cercas' },
  { id: 'quincho', name: 'Quincho Metálico', category: 'Techos' },
  { id: 'estructura_piscina', name: 'Estructura Piscina', category: 'Techos' },
]

// Regex patterns for dimension extraction
const dimensionPatterns = [
  { regex: /(\d+(?:\.\d+)?)\s*m\s*x\s*(\d+(?:\.\d+)?)\s*m/gi, unit: 'm' },
  { regex: /(\d+(?:\.\d+)?)\s*m\s*por\s*(\d+(?:\.\d+)?)\s*m/gi, unit: 'm' },
  { regex: /(\d+(?:\.\d+)?)\s*m\s*[x×]\s*(\d+(?:\.\d+)?)\s*m/gi, unit: 'm' },
  { regex: /(\d+(?:\.\d+)?)\s*metros?\s*x\s*(\d+(?:\.\d+)?)\s*metros?/gi, unit: 'm' },
  { regex: /(\d+(?:\.\d+)?)\s*cm\s*x\s*(\d+(?:\.\d+)?)\s*cm/gi, unit: 'cm' },
  { regex: /(\d+(?:\.\d+)?)\s*cm\s*por\s*(\d+(?:\.\d+)?)\s*cm/gi, unit: 'cm' },
  { regex: /(\d+(?:\.\d+)?)\s*cm\s*[x×]\s*(\d+(?:\.\d+)?)\s*cm/gi, unit: 'cm' },
  { regex: /(\d+(?:\.\d+)?)\s*centimetros?\s*x\s*(\d+(?:\.\d+)?)\s*centimetros?/gi, unit: 'cm' },
  { regex: /(\d+(?:\.\d+)?)\s*mm\s*x\s*(\d+(?:\.\d+)?)\s*mm/gi, unit: 'mm' },
  { regex: /(\d+(?:\.\d+)?)\s*mm\s*por\s*(\d+(?:\.\d+)?)\s*mm/gi, unit: 'mm' },
  { regex: /(\d+(?:\.\d+)?)\s*mm\s*[x×]\s*(\d+(?:\.\d+)?)\s*mm/gi, unit: 'mm' },
  { regex: /(\d+(?:\.\d+)?)\s*milimetros?\s*x\s*(\d+(?:\.\d+)?)\s*milimetros?/gi, unit: 'mm' },
  { regex: /(\d+(?:\.\d+)?)\s*['"]\s*x\s*(\d+(?:\.\d+)?)\s*['"]/gi, unit: 'in' },
  { regex: /(\d+(?:\s+\d+\/\d+)?)\s*["']\s*x\s*(\d+(?:\s+\d+\/\d+)?)\s*["']/gi, unit: 'in' },
  { regex: /(\d+(?:\.\d+)?)\s*pulgadas?\s*x\s*(\d+(?:\.\d+)?)\s*pulgadas?/gi, unit: 'in' },
  { regex: /(\d+(?:\.\d+)?)\s*pulg\s*x\s*(\d+(?:\.\d+)?)\s*pulg/gi, unit: 'in' },
  { regex: /(\d+(?:\.\d+)?)\s*"(\d+(?:\.\d+)?)"/gi, unit: 'in' },
  { regex: /(\d+(?:\.\d+)?)\s*ft\s*x\s*(\d+(?:\.\d+)?)\s*ft/gi, unit: 'ft' },
  { regex: /(\d+(?:\.\d+)?)\s*pies?\s*x\s*(\d+(?:\.\d+)?)\s*pies?/gi, unit: 'ft' },
  { regex: /(\d{3,4})\s*[x×]\s*(\d{3,4})(?!\s*m|mm|cm|pulg)/gi, unit: 'mm' },
  { regex: /(\d{3,4})\s*por\s*(\d{3,4})(?!\s*m|mm|cm|pulg)/gi, unit: 'mm' },
]

// Crossbar/travesaño patterns
const travesanoPatterns = [
  /(\d+)\s*(?:travesaño|travesanos|barrotes|barras|crossbar|crossbars)/gi,
  /(?:travesaño|travesanos|barrotes|barras|crossbar)\s*(?:de\s*)?(\d+)/gi,
]

// Helper function to convert to millimeters
const convertToMM = (value: number, unit: string): number => {
  const conversions: { [key: string]: number } = {
    'mm': 1,
    'cm': 10,
    'm': 1000,
    'in': 25.4,
    'ft': 304.8,
  }
  return value * (conversions[unit] || 1)
}

// Helper function to parse fractional inches
const parseFractionalInch = (str: string): number => {
  const match = str.match(/(\d+)\s+(\d+)\/(\d+)/)
  if (match) {
    const whole = parseInt(match[1])
    const num = parseInt(match[2])
    const den = parseInt(match[3])
    return (whole + num / den) * 25.4
  }
  const simpleMatch = str.match(/(\d+)\/(\d+)/)
  if (simpleMatch) {
    return (parseInt(simpleMatch[1]) / parseInt(simpleMatch[2])) * 25.4
  }
  return 0
}

// Extract dimensions from text
function extractDimensions(text: string): { width: number; height: number; unit: string } | null {
  for (const pattern of dimensionPatterns) {
    const matches = text.matchAll(pattern.regex)
    for (const match of matches) {
      let val1: number, val2: number
      if (match[0].includes('/')) {
        val1 = parseFractionalInch(match[1])
        val2 = parseFractionalInch(match[2])
      } else {
        val1 = parseFloat(match[1])
        val2 = parseFloat(match[2])
      }
      if (val1 > 0 && val2 > 0) {
        const widthMM = convertToMM(val1, pattern.unit)
        const heightMM = convertToMM(val2, pattern.unit)
        // Validate reasonable dimensions
        if (widthMM >= 100 && widthMM <= 10000 && heightMM >= 100 && heightMM <= 10000) {
          return {
            width: widthMM,
            height: heightMM,
            unit: pattern.unit
          }
        }
      }
    }
  }
  return null
}

// Extract travesaños count
function extractTravesanos(text: string): number {
  for (const pattern of travesanoPatterns) {
    const match = text.match(pattern)
    if (match && match[1]) {
      const count = parseInt(match[1])
      if (!isNaN(count) && count > 0 && count <= 20) {
        return count
      }
    }
  }
  if (/\btravesaño|travesanos|barrotes|barras|crossbar\b/i.test(text)) {
    return 2
  }
  return 0
}

// Generate structure objects based on type and dimensions
function generateStructure(
  structureType: string,
  dimensions: { width: number; height: number; unit: string },
  travesanos: number
): any[] {
  const { width, height } = dimensions
  const tubo = 25.4 // Default tube size (1 inch)
  const halfHeight = height / 2
  const halfWidth = width / 2

  switch (structureType) {
    // ==================== PUERTAS ====================
    case 'puerta_simple':
      return [
        { type: 'box', name: 'Marco superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: tubo, height, depth: tubo }, position: { x: -halfWidth + tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: tubo, height, depth: tubo }, position: { x: halfWidth - tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste central', dimensions: { width: tubo, height, depth: tubo }, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'puerta_con_travesanos':
      const numTravesanos = travesanos > 0 ? travesanos : 2
      const objects: any[] = [
        { type: 'box', name: 'Marco superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: tubo, height, depth: tubo }, position: { x: -halfWidth + tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: tubo, height, depth: tubo }, position: { x: halfWidth - tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste central', dimensions: { width: tubo, height, depth: tubo }, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      for (let i = 0; i < numTravesanos; i++) {
        const spacing = height / (numTravesanos + 1)
        const yPos = -halfHeight + spacing * (i + 1)
        objects.push({
          type: 'box',
          name: `Travesaño ${i + 1}`,
          dimensions: { width: width - tubo * 2, height: tubo, depth: tubo },
          position: { x: 0, y: yPos, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return objects

    case 'puerta_corrediza':
      return [
        { type: 'box', name: 'Riel superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Riel inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja de puerta', dimensions: { width: width - tubo * 2, height: height - tubo * 2, depth: tubo }, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'puerta_ventana':
      const windowWidth = width * 0.5
      const windowHeight = height * 0.5
      return [
        { type: 'box', name: 'Marco superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: tubo, height, depth: tubo }, position: { x: -halfWidth + tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: tubo, height, depth: tubo }, position: { x: halfWidth - tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco ventana', dimensions: { width: windowWidth, height: windowHeight, depth: tubo }, position: { x: 0, y: tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'puerta_doble':
      return [
        { type: 'box', name: 'Marco superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: tubo, height, depth: tubo }, position: { x: -halfWidth + tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: tubo, height, depth: tubo }, position: { x: halfWidth - tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste central', dimensions: { width: tubo, height, depth: tubo }, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja izquierda', dimensions: { width: halfWidth - tubo, height: height - tubo * 2, depth: tubo }, position: { x: -halfWidth/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja derecha', dimensions: { width: halfWidth - tubo, height: height - tubo * 2, depth: tubo }, position: { x: halfWidth/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    // ==================== PORTONES ====================
    case 'porton_abatible':
      const portonTubo = 38.1
      const portonHalfHeight = height / 2
      return [
        { type: 'box', name: 'Marco superior', dimensions: { width, height: portonTubo, depth: portonTubo }, position: { x: 0, y: portonHalfHeight - portonTubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco inferior', dimensions: { width, height: portonTubo, depth: portonTubo }, position: { x: 0, y: -portonHalfHeight + portonTubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: portonTubo, height, depth: portonTubo }, position: { x: -halfWidth + portonTubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: portonTubo, height, depth: portonTubo }, position: { x: halfWidth - portonTubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja izquierda', dimensions: { width: halfWidth - portonTubo, height: height - portonTubo * 2, depth: portonTubo }, position: { x: -halfWidth/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja derecha', dimensions: { width: halfWidth - portonTubo, height: height - portonTubo * 2, depth: portonTubo }, position: { x: halfWidth/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'porton_corredizo':
      return [
        { type: 'box', name: 'Riel superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Riel inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja de portón', dimensions: { width: width - tubo * 2, height: height - tubo * 2, depth: tubo }, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    // ==================== CARCELES ====================
    case 'cancel_corredizo':
      const numHojasCancel = Math.floor(width / 1000)
      const cancelObjects: any[] = [
        { type: 'box', name: 'Riel superior', dimensions: { width, height: tubo * 2, depth: tubo }, position: { x: 0, y: halfHeight - tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Riel inferior', dimensions: { width, height: tubo * 2, depth: tubo }, position: { x: 0, y: -halfHeight + tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      for (let i = 0; i < numHojasCancel; i++) {
        const xPos = -halfWidth + (width / numHojasCancel) * i + (width / numHojasCancel) / 2
        cancelObjects.push({
          type: 'box',
          name: `Hoja ${i + 1}`,
          dimensions: { width: width / numHojasCancel - tubo, height: height - tubo * 4, depth: tubo },
          position: { x: xPos, y: 0, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return cancelObjects

    case 'cancel_telescopico':
      return [
        { type: 'box', name: 'Riel superior', dimensions: { width, height: tubo * 2, depth: tubo }, position: { x: 0, y: halfHeight - tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Riel inferior', dimensions: { width, height: tubo * 2, depth: tubo }, position: { x: 0, y: -halfHeight + tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja principal', dimensions: { width: width * 0.6, height: height - tubo * 4, depth: tubo }, position: { x: -width * 0.2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja secundaria', dimensions: { width: width * 0.4, height: height - tubo * 4, depth: tubo }, position: { x: width * 0.3, y: 0, z: tubo * 2 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'cancel_basculante':
      return [
        { type: 'box', name: 'Marco izquierdo', dimensions: { width: tubo, height, depth: tubo }, position: { x: -halfWidth + tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco derecho', dimensions: { width: tubo, height, depth: tubo }, position: { x: halfWidth - tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Hoja basculante', dimensions: { width: width - tubo * 2, height: 50, depth: tubo }, position: { x: 0, y: halfHeight - 25, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'cancel_cuadros':
      const cuadrosX = Math.floor(width / 300)
      const cuadrosY = Math.floor(height / 300)
      const cuadrosObjects: any[] = [
        { type: 'box', name: 'Marco', dimensions: { width, height, depth: tubo }, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      for (let i = 0; i < cuadrosX; i++) {
        for (let j = 0; j < cuadrosY; j++) {
          cuadrosObjects.push({
            type: 'box',
            name: `Cuadro ${i + 1}-${j + 1}`,
            dimensions: { width: tubo, height: tubo, depth: tubo },
            position: { 
              x: -halfWidth + (width / (cuadrosX + 1)) * (i + 1),
              y: -halfHeight + (height / (cuadrosY + 1)) * (j + 1),
              z: 0 
            },
            rotation: { x: 0, y: 0, z: 0 }
          })
        }
      }
      return cuadrosObjects

    // ==================== BARANDAS ====================
    case 'baranda_simple':
      const barandaAlto = 1000
      const barandaLargo = width
      const numPostesBaranda = Math.floor(barandaLargo / 500) + 1
      const barandaObjects: any[] = [
        { type: 'box', name: 'Barra superior', dimensions: { width: barandaLargo, height: tubo, depth: tubo }, position: { x: 0, y: barandaAlto/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } }
      ]
      for (let i = 0; i < numPostesBaranda; i++) {
        const xPos = -barandaLargo / 2 + (barandaLargo / (numPostesBaranda - 1)) * i
        barandaObjects.push({
          type: 'box',
          name: `Poste ${i + 1}`,
          dimensions: { width: tubo, height: barandaAlto, depth: tubo },
          position: { x: xPos, y: 0, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return barandaObjects

    case 'baranda_con_barrotes':
      const barandaAlto2 = 1000
      const barandaLargo2 = width
      const numBarrotes = Math.floor(barandaLargo2 / 150) + 1
      const barandaObjects2: any[] = [
        { type: 'box', name: 'Barra superior', dimensions: { width: barandaLargo2, height: tubo, depth: tubo }, position: { x: 0, y: barandaAlto2/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Barra inferior', dimensions: { width: barandaLargo2, height: tubo, depth: tubo }, position: { x: 0, y: -barandaAlto2/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } }
      ]
      for (let i = 0; i < numBarrotes; i++) {
        const xPos = -barandaLargo2 / 2 + (barandaLargo2 / (numBarrotes - 1)) * i
        barandaObjects2.push({
          type: 'box',
          name: `Barrote ${i + 1}`,
          dimensions: { width: tubo, height: barandaAlto2 - tubo * 2, depth: tubo },
          position: { x: xPos, y: 0, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return barandaObjects2

    case 'baranda_recta':
    case 'baranda_angular':
      return [
        { type: 'box', name: 'Barra superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Barra inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: tubo, height, depth: tubo }, position: { x: -halfWidth + tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: tubo, height, depth: tubo }, position: { x: halfWidth - tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'baranda_balcon':
      const balconProfundo = 1000
      const barandaBalconObjects: any[] = [
        { type: 'box', name: 'Barra superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: 100, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Lateral izquierda', dimensions: { width: tubo, height: 100, depth: balconProfundo }, position: { x: -halfWidth + tubo/2, y: 50, z: balconProfundo/2 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Lateral derecha', dimensions: { width: tubo, height: 100, depth: balconProfundo }, position: { x: halfWidth - tubo/2, y: 50, z: balconProfundo/2 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Piso', dimensions: { width, height: 20, depth: balconProfundo }, position: { x: 0, y: -10, z: balconProfundo/2 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      const numBarrotesBalcon = Math.floor(width / 200)
      for (let i = 0; i < numBarrotesBalcon; i++) {
        const xPos = -halfWidth + (width / (numBarrotesBalcon + 1)) * (i + 1)
        barandaBalconObjects.push({
          type: 'box',
          name: `Barrote ${i + 1}`,
          dimensions: { width: tubo, height: 100, depth: tubo },
          position: { x: xPos, y: 50, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return barandaBalconObjects

    // ==================== ESCALERAS ====================
    case 'escalera_simple':
      const escaleraAncho = 800
      const numPeldanos = Math.floor(height / 200)
      const escaleraObjects: any[] = []
      
      // Rieles laterales conectados desde el suelo
      for (let i = 0; i < numPeldanos; i++) {
        const yBase = -halfHeight + (height / numPeldanos) * i
        const yTop = -halfHeight + (height / numPeldanos) * (i + 1)
        
        escaleraObjects.push({
          type: 'box',
          name: `Tramo izquierdo ${i + 1}`,
          dimensions: { width: tubo, height: Math.sqrt(Math.pow(height/numPeldanos, 2) + Math.pow(300, 2)), depth: tubo },
          position: { x: -escaleraAncho/2, y: (yBase + yTop) / 2, z: 150 * i + 150 },
          rotation: { x: 32, y: 0, z: 0 }
        })
        
        escaleraObjects.push({
          type: 'box',
          name: `Tramo derecho ${i + 1}`,
          dimensions: { width: tubo, height: Math.sqrt(Math.pow(height/numPeldanos, 2) + Math.pow(300, 2)), depth: tubo },
          position: { x: escaleraAncho/2, y: (yBase + yTop) / 2, z: 150 * i + 150 },
          rotation: { x: 32, y: 0, z: 0 }
        })
      }
      
      // Peldaños conectados a los rieles
      for (let i = 0; i < numPeldanos; i++) {
        const yPos = -halfHeight + (height / numPeldanos) * i
        const zPos = 150 * i + 75
        escaleraObjects.push({
          type: 'box',
          name: `Peldaño ${i + 1}`,
          dimensions: { width: escaleraAncho - tubo * 2, height: tubo, depth: tubo },
          position: { x: 0, y: yPos + (height/numPeldanos)/2, z: zPos },
          rotation: { x: 32, y: 0, z: 0 }
        })
      }
      return escaleraObjects

    case 'escalera_caracol':
      const numPeldanosCaracol = Math.max(12, Math.floor(height / 200))
      const radioCaracol = Math.min(400, width / 3)
      const alturaPeldano = height / numPeldanosCaracol
      const caracolObjects: any[] = [
        { type: 'cylinder', name: 'Eje central', dimensions: { radius: 50, length: height }, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } }
      ]
      for (let i = 0; i < numPeldanosCaracol; i++) {
        const angle = (i / numPeldanosCaracol) * Math.PI * 2
        const yPos = -halfHeight + alturaPeldano * i + alturaPeldano/2
        const xPos = Math.cos(angle) * radioCaracol
        const zPos = Math.sin(angle) * radioCaracol
        caracolObjects.push({
          type: 'box',
          name: `Peldaño ${i + 1}`,
          dimensions: { width: radioCaracol, height: tubo, depth: radioCaracol },
          position: { x: xPos, y: yPos, z: zPos },
          rotation: { x: 0, y: -angle * (180/Math.PI) + 90, z: 0 }
        })
      }
      return caracolObjects

    case 'escalera_madera':
    case 'escalera_exterior':
      const escaleraAncho2 = 800
      const numPeldanos2 = Math.floor(height / 200)
      const escaleraObjects2: any[] = []
      
      for (let i = 0; i < numPeldanos2; i++) {
        const yBase = -halfHeight + (height / numPeldanos2) * i
        const yTop = -halfHeight + (height / numPeldanos2) * (i + 1)
        
        escaleraObjects2.push({
          type: 'box',
          name: `Tramo izquierdo ${i + 1}`,
          dimensions: { width: tubo, height: Math.sqrt(Math.pow(height/numPeldanos2, 2) + Math.pow(300, 2)), depth: tubo },
          position: { x: -escaleraAncho2/2, y: (yBase + yTop) / 2, z: 150 * i + 150 },
          rotation: { x: 32, y: 0, z: 0 }
        })
        
        escaleraObjects2.push({
          type: 'box',
          name: `Tramo derecho ${i + 1}`,
          dimensions: { width: tubo, height: Math.sqrt(Math.pow(height/numPeldanos2, 2) + Math.pow(300, 2)), depth: tubo },
          position: { x: escaleraAncho2/2, y: (yBase + yTop) / 2, z: 150 * i + 150 },
          rotation: { x: 32, y: 0, z: 0 }
        })
      }
      
      for (let i = 0; i < numPeldanos2; i++) {
        const yPos = -halfHeight + (height / numPeldanos2) * i
        const zPos = 150 * i + 75
        escaleraObjects2.push({
          type: 'box',
          name: `Peldaño ${i + 1}`,
          dimensions: { width: escaleraAncho2 - tubo * 2, height: 30, depth: tubo },
          position: { x: 0, y: yPos + (height/numPeldanos2)/2, z: zPos },
          rotation: { x: 32, y: 0, z: 0 }
        })
      }
      return escaleraObjects2

    case 'escalera_helice':
      const numVueltas = 2
      const numPeldanosHelice = 24
      const radioHelice = 300
      const alturaPeldanoHelice = height / numPeldanosHelice
      const heliceObjects: any[] = []
      
      for (let i = 0; i < numPeldanosHelice; i++) {
        const angle = (i / numPeldanosHelice) * Math.PI * 2 * numVueltas
        const yPos = -halfHeight + alturaPeldanoHelice * i + alturaPeldanoHelice/2
        const xPos = Math.cos(angle) * radioHelice
        const zPos = Math.sin(angle) * radioHelice
        
        heliceObjects.push({
          type: 'box',
          name: `Peldaño ${i + 1}`,
          dimensions: { width: radioHelice, height: tubo, depth: radioHelice * 0.4 },
          position: { x: xPos, y: yPos, z: zPos },
          rotation: { x: 0, y: -angle * (180/Math.PI) + 90, z: 20 }
        })
      }
      return heliceObjects

    // ==================== REJAS ====================
    case 'reja_ventana':
    case 'reja_decorativa':
    case 'reja_seguridad':
      const rejaTubo = 12.7
      const numBarrotesReja = Math.floor(width / 100) + 1
      const rejaObjects: any[] = [
        { type: 'box', name: 'Marco superior', dimensions: { width, height: rejaTubo, depth: rejaTubo }, position: { x: 0, y: halfHeight - rejaTubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco inferior', dimensions: { width, height: rejaTubo, depth: rejaTubo }, position: { x: 0, y: -halfHeight + rejaTubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: rejaTubo, height, depth: rejaTubo }, position: { x: -halfWidth + rejaTubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: rejaTubo, height, depth: rejaTubo }, position: { x: halfWidth - rejaTubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      for (let i = 0; i < numBarrotesReja; i++) {
        const xPos = -halfWidth + rejaTubo + (width - rejaTubo*2) / (numBarrotesReja - 1) * i
        rejaObjects.push({
          type: 'box',
          name: `Barrote ${i + 1}`,
          dimensions: { width: rejaTubo, height: height - rejaTubo * 2, depth: rejaTubo },
          position: { x: xPos, y: 0, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return rejaObjects

    case 'reja_balcon':
      const balconAncho = 2000
      const balconAlto = 1000
      const numVerticales = Math.floor(balconAncho / 200)
      const rejaBalconObjects: any[] = [
        { type: 'box', name: 'Barra superior', dimensions: { width: balconAncho, height: tubo, depth: tubo }, position: { x: 0, y: balconAlto/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Barra inferior', dimensions: { width: balconAncho, height: tubo, depth: tubo }, position: { x: 0, y: -balconAlto/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      for (let i = 0; i < numVerticales; i++) {
        const xPos = -balconAncho/2 + (balconAncho / (numVerticales - 1)) * i
        rejaBalconObjects.push({
          type: 'box',
          name: `Vertical ${i + 1}`,
          dimensions: { width: tubo, height: balconAlto, depth: tubo },
          position: { x: xPos, y: 0, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return rejaBalconObjects

    // ==================== TECHOS ====================
    case 'techo_simple':
      const techoProfundidad = height
      const vigaTecho = 50.8
      const numVigas = Math.floor(width / 600) + 1
      const techoObjects: any[] = []
      for (let i = 0; i < numVigas; i++) {
        const xPos = -halfWidth + (width / (numVigas - 1)) * i
        techoObjects.push({
          type: 'box',
          name: `Viga ${i + 1}`,
          dimensions: { width: vigaTecho, height: vigaTecho, depth: techoProfundidad },
          position: { x: xPos, y: vigaTecho/2, z: 0 },
          rotation: { x: 5, y: 0, z: 0 }
        })
      }
      techoObjects.push({
        type: 'box',
        name: 'Viga superior',
        dimensions: { width, height: vigaTecho, depth: vigaTecho },
        position: { x: 0, y: vigaTecho, z: 0 },
        rotation: { x: 5, y: 0, z: 0 }
      })
      return techoObjects

    case 'techo_dos_aguas':
      const techoProfundidad2 = height
      const vigaTecho2 = 50.8
      const numVigas2 = Math.floor(width / 600) + 1
      const techoObjects2: any[] = [
        { type: 'box', name: 'Viga central', dimensions: { width: vigaTecho2, height: 100, depth: techoProfundidad2 }, position: { x: 0, y: 50, z: 0 }, rotation: { x: 0, y: 0, z: 0 } }
      ]
      for (let i = 0; i < numVigas2; i++) {
        const xPos = -halfWidth + (width / (numVigas2 - 1)) * i
        techoObjects2.push({
          type: 'box',
          name: `Viga izquierda ${i + 1}`,
          dimensions: { width: vigaTecho2, height: vigaTecho2, depth: techoProfundidad2 / 2 },
          position: { x: xPos, y: 50, z: -techoProfundidad2/4 },
          rotation: { x: 15, y: 0, z: 0 }
        })
        techoObjects2.push({
          type: 'box',
          name: `Viga derecha ${i + 1}`,
          dimensions: { width: vigaTecho2, height: vigaTecho2, depth: techoProfundidad2 / 2 },
          position: { x: xPos, y: 50, z: techoProfundidad2/4 },
          rotation: { x: -15, y: 0, z: 0 }
        })
      }
      return techoObjects2

    case 'techo_corredizo':
      return [
        { type: 'box', name: 'Riel superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Riel inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Panel de techo', dimensions: { width: width - tubo * 2, height: 50, depth: height - tubo * 2 }, position: { x: 0, y: 25, z: 0 }, rotation: { x: 5, y: 0, z: 0 } },
      ]

    case 'quincho':
      const quinchoProfundidad = Math.min(3000, height)
      const quinchoViga = 50.8
      const numVigasQuincho = Math.floor(width / 500) + 1
      const quinchoObjects: any[] = []
      
      // Columnas
      for (let i = 0; i < 4; i++) {
        const x = i < 2 ? -halfWidth + quinchoViga : halfWidth - quinchoViga
        const z = i % 2 === 0 ? -quinchoProfundidad/2 + quinchoViga : quinchoProfundidad/2 - quinchoViga
        quinchoObjects.push({
          type: 'box',
          name: `Columna ${i + 1}`,
          dimensions: { width: quinchoViga, height: 2500, depth: quinchoViga },
          position: { x, y: 1250, z },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      
      // Vigas
      for (let i = 0; i < numVigasQuincho; i++) {
        const xPos = -halfWidth + (width / (numVigasQuincho - 1)) * i
        quinchoObjects.push({
          type: 'box',
          name: `Viga ${i + 1}`,
          dimensions: { width: quinchoViga, height: quinchoViga, depth: quinchoProfundidad },
          position: { x: xPos, y: 2500, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return quinchoObjects

    case 'estructura_piscina':
      const piscinaProfundidad = Math.min(4000, height)
      const piscinaViga = 50.8
      const numVigasPiscina = Math.floor(width / 800) + 1
      const piscinaObjects: any[] = []
      
      for (let i = 0; i < numVigasPiscina; i++) {
        const xPos = -halfWidth + (width / (numVigasPiscina - 1)) * i
        piscinaObjects.push({
          type: 'box',
          name: `Viga ${i + 1}`,
          dimensions: { width: piscinaViga, height: piscinaViga, depth: piscinaProfundidad },
          position: { x: xPos, y: 3000, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return piscinaObjects

    // ==================== PERGOLAS ====================
    case 'pergola_simple':
    case 'pergola_adosada':
    case 'pergola_autoportante':
    case 'pergola_toldo':
      const pergolaWidth = width
      const pergolaDepth = height
      const pergolaTubo = 50.8
      const pergolaHalfWidth = pergolaWidth / 2
      const pergolaHalfDepth = pergolaDepth / 2
      const isAutoportante = structureType === 'pergola_autoportante'

      const pergolaObjects: any[] = [
        { type: 'box', name: 'Viga frontal', dimensions: { width: pergolaWidth, height: pergolaTubo, depth: pergolaTubo }, position: { x: 0, y: 2500, z: -pergolaHalfDepth }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Viga trasera', dimensions: { width: pergolaWidth, height: pergolaTubo, depth: pergolaTubo }, position: { x: 0, y: 2500, z: pergolaHalfDepth }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Viga lateral 1', dimensions: { width: pergolaTubo, height: pergolaTubo, depth: pergolaDepth }, position: { x: -pergolaHalfWidth, y: 2500, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Viga lateral 2', dimensions: { width: pergolaTubo, height: pergolaTubo, depth: pergolaDepth }, position: { x: pergolaHalfWidth, y: 2500, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

      if (isAutoportante) {
        pergolaObjects.push(
          { type: 'box', name: 'Poste delantero izquierdo', dimensions: { width: pergolaTubo, height: 2500, depth: pergolaTubo }, position: { x: -pergolaHalfWidth, y: 1250, z: -pergolaHalfDepth }, rotation: { x: 0, y: 0, z: 0 } },
          { type: 'box', name: 'Poste delantero derecho', dimensions: { width: pergolaTubo, height: 2500, depth: pergolaTubo }, position: { x: pergolaHalfWidth, y: 1250, z: -pergolaHalfDepth }, rotation: { x: 0, y: 0, z: 0 } },
          { type: 'box', name: 'Poste trasero izquierdo', dimensions: { width: pergolaTubo, height: 2500, depth: pergolaTubo }, position: { x: -pergolaHalfWidth, y: 1250, z: pergolaHalfDepth }, rotation: { x: 0, y: 0, z: 0 } },
          { type: 'box', name: 'Poste trasero derecho', dimensions: { width: pergolaTubo, height: 2500, depth: pergolaTubo }, position: { x: pergolaHalfWidth, y: 1250, z: pergolaHalfDepth }, rotation: { x: 0, y: 0, z: 0 } }
        )
      }
      return pergolaObjects

    // ==================== MEZANNINAS ====================
    case 'mezannina_simple':
      const mezzWidth = width
      const mezzDepth = height
      const mezzVigaSize = 100
      const numMezzVigas = Math.floor(mezzWidth / 500) + 1
      const mezzObjects: any[] = []
      for (let i = 0; i < numMezzVigas; i++) {
        const xPos = -mezzWidth/2 + (mezzWidth / (numMezzVigas - 1)) * i
        mezzObjects.push({
          type: 'box',
          name: `Viga ${i + 1}`,
          dimensions: { width: mezzVigaSize, height: mezzVigaSize, depth: mezzDepth },
          position: { x: xPos, y: mezzVigaSize/2, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return mezzObjects

    case 'mezannina_con_baranda':
      const mezzWidth2 = width
      const mezzDepth2 = height
      const mezzVigaSize2 = 100
      const numMezzVigas2 = Math.floor(mezzWidth2 / 500) + 1
      const mezzObjects2: any[] = []
      for (let i = 0; i < numMezzVigas2; i++) {
        const xPos = -mezzWidth2/2 + (mezzWidth2 / (numMezzVigas2 - 1)) * i
        mezzObjects2.push({
          type: 'box',
          name: `Viga ${i + 1}`,
          dimensions: { width: mezzVigaSize2, height: mezzVigaSize2, depth: mezzDepth2 },
          position: { x: xPos, y: mezzVigaSize2/2, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      const barandaHeight = 1000
      mezzObjects2.push(
        { type: 'box', name: 'Barra frontal', dimensions: { width: mezzWidth2, height: 25.4, depth: 25.4 }, position: { x: 0, y: mezzVigaSize2 + barandaHeight/2, z: -mezzDepth2/2 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Barra trasera', dimensions: { width: mezzWidth2, height: 25.4, depth: 25.4 }, position: { x: 0, y: mezzVigaSize2 + barandaHeight/2, z: mezzDepth2/2 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Barra lateral izquierda', dimensions: { width: 25.4, height: 25.4, depth: mezzDepth2 }, position: { x: -mezzWidth2/2, y: mezzVigaSize2 + barandaHeight/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Barra lateral derecha', dimensions: { width: 25.4, height: 25.4, depth: mezzDepth2 }, position: { x: mezzWidth2/2, y: mezzVigaSize2 + barandaHeight/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } }
      )
      return mezzObjects2

    // ==================== SOPORTES ====================
    case 'soporte_ac':
      return [
        { type: 'box', name: 'Base', dimensions: { width: 600, height: 10, depth: 600 }, position: { x: 0, y: -halfHeight + 5, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pie izquierdo', dimensions: { width: tubo, height: height, depth: tubo }, position: { x: -250, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pie derecho', dimensions: { width: tubo, height: height, depth: tubo }, position: { x: 250, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Soporte equipo', dimensions: { width: 800, height: tubo, depth: 300 }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'soporte_tanque':
      const tanqueRadio = Math.min(500, width / 3)
      return [
        { type: 'box', name: 'Base', dimensions: { width: tanqueRadio * 3, height: 50, depth: tanqueRadio * 3 }, position: { x: 0, y: -halfHeight + 25, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste 1', dimensions: { width: tubo, height: height, depth: tubo }, position: { x: -tanqueRadio, y: 25, z: -tanqueRadio }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste 2', dimensions: { width: tubo, height: height, depth: tubo }, position: { x: tanqueRadio, y: 25, z: -tanqueRadio }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste 3', dimensions: { width: tubo, height: height, depth: tubo }, position: { x: -tanqueRadio, y: 25, z: tanqueRadio }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste 4', dimensions: { width: tubo, height: height, depth: tubo }, position: { x: tanqueRadio, y: 25, z: tanqueRadio }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'cylinder', name: 'Plataforma tanque', dimensions: { radius: tanqueRadio, length: 20 }, position: { x: 0, y: height/2 + 10, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'estructura_soporte':
      return [
        { type: 'box', name: 'Viga de soporte', dimensions: { width, height: tubo * 2, depth: tubo * 2 }, position: { x: 0, y: halfHeight - tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Columna izquierda', dimensions: { width: tubo, height, depth: tubo }, position: { x: -width/3, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Columna derecha', dimensions: { width: tubo, height, depth: tubo }, position: { x: width/3, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    // ==================== MARCOS ====================
    case 'marco':
      return [
        { type: 'box', name: 'Marco superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: tubo, height, depth: tubo }, position: { x: -halfWidth + tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: tubo, height, depth: tubo }, position: { x: halfWidth - tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    // ==================== DECORATIVOS ====================
    case 'macetero':
      const maceteroHeight = Math.min(height, 500)
      const maceteroObjects: any[] = []
      const sides = 4
      for (let i = 0; i < sides; i++) {
        const angle = (i / sides) * Math.PI * 2
        const xPos = Math.cos(angle) * halfWidth
        const zPos = Math.sin(angle) * (width / 4)
        maceteroObjects.push({
          type: 'box',
          name: `Lado ${i + 1}`,
          dimensions: { width: tubo * 2, height: maceteroHeight, depth: tubo * 2 },
          position: { x: xPos, y: maceteroHeight/2, z: zPos },
          rotation: { x: 0, y: -angle * (180/Math.PI) + 90, z: 0 }
        })
      }
      maceteroObjects.push({
        type: 'box',
        name: 'Base',
        dimensions: { width: width, height: 20, depth: width / 2 },
        position: { x: 0, y: 10, z: 0 },
        rotation: { x: 0, y: 0, z: 0 }
      })
      return maceteroObjects

    case 'fuente':
      const fuenteHeight = Math.min(height, 500)
      return [
        { type: 'cylinder', name: 'Cuerpo de fuente', dimensions: { radius: halfWidth, length: fuenteHeight }, position: { x: 0, y: fuenteHeight/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'torus', name: 'Borde de fuente', dimensions: { radius: halfWidth, tubeRadius: tubo }, position: { x: 0, y: fuenteHeight - tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Base', dimensions: { width: width, height: 50, depth: width }, position: { x: 0, y: 25, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'arco':
      const arcoObjects: any[] = [
        { type: 'torus', name: 'Arco principal', dimensions: { radius: halfWidth, tubeRadius: tubo }, position: { x: 0, y: halfHeight, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Base izquierda', dimensions: { width: tubo * 2, height: tubo * 2, depth: tubo * 2 }, position: { x: -halfWidth, y: tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Base derecha', dimensions: { width: tubo * 2, height: tubo * 2, depth: tubo * 2 }, position: { x: halfWidth, y: tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      if (height > 2000) {
        arcoObjects.push(
          { type: 'box', name: 'Columna izquierda', dimensions: { width: tubo, height: height - halfHeight, depth: tubo }, position: { x: -halfWidth, y: (height - halfHeight)/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
          { type: 'box', name: 'Columna derecha', dimensions: { width: tubo, height: height - halfHeight, depth: tubo }, position: { x: halfWidth, y: (height - halfHeight)/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } }
        )
      }
      return arcoObjects

    // ==================== MUEBLES ====================
    case 'mesa':
      const mesaAltura = Math.min(height, 750)
      return [
        { type: 'box', name: 'Superficie de mesa', dimensions: { width, height: 30, depth: Math.min(height, 800) }, position: { x: 0, y: mesaAltura - 15, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata delantera izquierda', dimensions: { width: tubo, height: mesaAltura - 30, depth: tubo }, position: { x: -width/3, y: (mesaAltura - 30)/2, z: -height/6 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata delantera derecha', dimensions: { width: tubo, height: mesaAltura - 30, depth: tubo }, position: { x: width/3, y: (mesaAltura - 30)/2, z: -height/6 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata trasera izquierda', dimensions: { width: tubo, height: mesaAltura - 30, depth: tubo }, position: { x: -width/3, y: (mesaAltura - 30)/2, z: height/6 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata trasera derecha', dimensions: { width: tubo, height: mesaAltura - 30, depth: tubo }, position: { x: width/3, y: (mesaAltura - 30)/2, z: height/6 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'silla':
      const sillaAltura = Math.min(height, 450)
      const sillaProfundo = Math.min(height, 400)
      return [
        { type: 'box', name: 'Asiento', dimensions: { width, height: 25, depth: sillaProfundo }, position: { x: 0, y: sillaAltura - 200, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Respaldo', dimensions: { width, height: sillaAltura * 0.5, depth: tubo }, position: { x: 0, y: sillaAltura/2 - 50, z: -sillaProfundo/2 + tubo }, rotation: { x: 5, y: 0, z: 0 } },
        { type: 'box', name: 'Pata delantera izquierda', dimensions: { width: tubo, height: sillaAltura - 200, depth: tubo }, position: { x: -width/3, y: (sillaAltura - 200)/2, z: -sillaProfundo/3 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata delantera derecha', dimensions: { width: tubo, height: sillaAltura - 200, depth: tubo }, position: { x: width/3, y: (sillaAltura - 200)/2, z: -sillaProfundo/3 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata trasera izquierda', dimensions: { width: tubo, height: sillaAltura - 200, depth: tubo }, position: { x: -width/3, y: (sillaAltura - 200)/2, z: sillaProfundo/3 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata trasera derecha', dimensions: { width: tubo, height: sillaAltura - 200, depth: tubo }, position: { x: width/3, y: (sillaAltura - 200)/2, z: sillaProfundo/3 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'estante':
      const estanteAltura = height
      const estanteProfundidad = 400
      const numNiveles = Math.max(3, Math.floor(estanteAltura / 400))
      const estanteObjects: any[] = [
        { type: 'box', name: 'Lateral izquierdo', dimensions: { width: tubo, height: estanteAltura, depth: tubo }, position: { x: -halfWidth + tubo, y: estanteAltura/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Lateral derecho', dimensions: { width: tubo, height: estanteAltura, depth: tubo }, position: { x: halfWidth - tubo, y: estanteAltura/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      for (let i = 0; i < numNiveles; i++) {
        const yPos = (estanteAltura / (numNiveles + 1)) * (i + 1)
        estanteObjects.push({
          type: 'box',
          name: `Nivel ${i + 1}`,
          dimensions: { width: width - tubo * 2, height: 20, depth: estanteProfundidad },
          position: { x: 0, y: yPos, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return estanteObjects

    case 'gondola':
      const gondolaAltura = Math.min(height, 1800)
      const gondolaProfundidad = 400
      const numNivelesGondola = Math.floor(gondolaAltura / 400)
      const gondolaObjects: any[] = [
        { type: 'box', name: 'Lateral izquierdo', dimensions: { width: tubo, height: gondolaAltura, depth: tubo }, position: { x: -halfWidth + tubo, y: gondolaAltura/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Lateral derecho', dimensions: { width: tubo, height: gondolaAltura, depth: tubo }, position: { x: halfWidth - tubo, y: gondolaAltura/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      for (let i = 0; i < numNivelesGondola; i++) {
        const yPos = (gondolaAltura / (numNivelesGondola + 1)) * (i + 1)
        gondolaObjects.push({
          type: 'box',
          name: `Nivel ${i + 1}`,
          dimensions: { width: width - tubo * 2, height: 15, depth: gondolaProfundidad },
          position: { x: 0, y: yPos, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return gondolaObjects

    case 'exhibidor':
      const exhibidorAltura = Math.min(height, 1500)
      const exhibidorObjects: any[] = [
        { type: 'box', name: 'Estructura base', dimensions: { width, height: tubo * 2, depth: tubo * 2 }, position: { x: 0, y: tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: tubo, height: exhibidorAltura, depth: tubo }, position: { x: -halfWidth + tubo, y: exhibidorAltura/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: tubo, height: exhibidorAltura, depth: tubo }, position: { x: halfWidth - tubo, y: exhibidorAltura/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Repisa superior', dimensions: { width, height: 20, depth: 200 }, position: { x: 0, y: exhibidorAltura - 20, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Repisa media', dimensions: { width, height: 20, depth: 200 }, position: { x: 0, y: exhibidorAltura/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      return exhibidorObjects

    case 'perchero':
      const percheroAltura = Math.min(height, 1600)
      return [
        { type: 'box', name: 'Base', dimensions: { width: 300, height: 50, depth: 300 }, position: { x: 0, y: 25, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste central', dimensions: { width: tubo * 2, height: percheroAltura, depth: tubo * 2 }, position: { x: 0, y: percheroAltura/2 + 25, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Brazo izquierdo', dimensions: { width: 400, height: tubo, depth: tubo }, position: { x: -200, y: percheroAltura - 20, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Brazo derecho', dimensions: { width: 400, height: tubo, depth: tubo }, position: { x: 200, y: percheroAltura - 20, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    case 'cama':
      return [
        { type: 'box', name: 'Base', dimensions: { width, height: 50, depth: Math.min(height, 2000) }, position: { x: 0, y: 25, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Cabecero', dimensions: { width, height: 500, depth: tubo * 2 }, position: { x: 0, y: 275, z: -Math.min(height, 2000)/2 + tubo }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata 1', dimensions: { width: tubo, height: 50, depth: tubo }, position: { x: -width/3, y: 25, z: -Math.min(height, 2000)/3 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata 2', dimensions: { width: tubo, height: 50, depth: tubo }, position: { x: width/3, y: 25, z: -Math.min(height, 2000)/3 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata 3', dimensions: { width: tubo, height: 50, depth: tubo }, position: { x: -width/3, y: 25, z: Math.min(height, 2000)/3 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Pata 4', dimensions: { width: tubo, height: 50, depth: tubo }, position: { x: width/3, y: 25, z: Math.min(height, 2000)/3 }, rotation: { x: 0, y: 0, z: 0 } },
      ]

    // ==================== CERCAS Y CERRAMIENTOS ====================
    case 'cerca_perimetral':
      const cercaAltura = 2000
      const cercaProfundidad = 500
      const numPostesCerca = Math.floor(width / 2000) + 1
      const cercaObjects: any[] = []
      
      for (let i = 0; i < numPostesCerca; i++) {
        const xPos = -halfWidth + (width / (numPostesCerca - 1)) * i
        cercaObjects.push({
          type: 'box',
          name: `Poste ${i + 1}`,
          dimensions: { width: tubo * 2, height: cercaAltura, depth: tubo * 2 },
          position: { x: xPos, y: cercaAltura/2, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      
      cercaObjects.push(
        { type: 'box', name: 'Barra superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: cercaAltura - tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Barra inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } }
      )
      
      for (let i = 0; i < numPostesCerca - 1; i++) {
        const xPos = -halfWidth + (width / (numPostesCerca - 1)) * i + (width / (numPostesCerca - 1)) / 2
        cercaObjects.push({
          type: 'box',
          name: `Panel ${i + 1}`,
          dimensions: { width: (width / (numPostesCerca - 1)) - tubo * 4, height: cercaAltura - tubo * 2, depth: tubo },
          position: { x: xPos, y: cercaAltura/2, z: cercaProfundidad/2 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return cercaObjects

    case 'cerramiento_balcon':
      const balconCerradoAltura = 1200
      const balconCerradoProfundidad = 1000
      const numVerticalesCerrado = Math.floor(width / 300)
      const cerramientoObjects: any[] = [
        { type: 'box', name: 'Piso', dimensions: { width, height: 20, depth: balconCerradoProfundidad }, position: { x: 0, y: -10, z: balconCerradoProfundidad/2 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Barra superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: balconCerradoAltura - tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Lateral izquierda', dimensions: { width: tubo, height: balconCerradoAltura, depth: balconCerradoProfundidad }, position: { x: -halfWidth + tubo/2, y: balconCerradoAltura/2, z: balconCerradoProfundidad/2 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Lateral derecha', dimensions: { width: tubo, height: balconCerradoAltura, depth: balconCerradoProfundidad }, position: { x: halfWidth - tubo/2, y: balconCerradoAltura/2, z: balconCerradoProfundidad/2 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
      for (let i = 0; i < numVerticalesCerrado; i++) {
        const xPos = -halfWidth + (width / (numVerticalesCerrado + 1)) * (i + 1)
        cerramientoObjects.push({
          type: 'box',
          name: `Vertical ${i + 1}`,
          dimensions: { width: tubo, height: balconCerradoAltura - tubo, depth: tubo },
          position: { x: xPos, y: balconCerradoAltura/2, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      return cerramientoObjects

    case 'fachada':
      const fachadaAltura = 3000
      const fachadaProfundidad = 200
      const numColumnasFachada = Math.floor(width / 1000) + 1
      const fachadaObjects: any[] = []
      
      for (let i = 0; i < numColumnasFachada; i++) {
        const xPos = -halfWidth + (width / (numColumnasFachada - 1)) * i
        fachadaObjects.push({
          type: 'box',
          name: `Columna ${i + 1}`,
          dimensions: { width: tubo * 2, height: fachadaAltura, depth: tubo * 2 },
          position: { x: xPos, y: fachadaAltura/2, z: 0 },
          rotation: { x: 0, y: 0, z: 0 }
        })
      }
      
      fachadaObjects.push(
        { type: 'box', name: 'Viga superior', dimensions: { width, height: tubo * 2, depth: tubo * 2 }, position: { x: 0, y: fachadaAltura - tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Viga inferior', dimensions: { width, height: tubo * 2, depth: tubo * 2 }, position: { x: 0, y: tubo, z: 0 }, rotation: { x: 0, y: 0, z: 0 } }
      )
      return fachadaObjects

    case 'marquesina':
      const marquesinaProfundidad = Math.min(2000, height)
      const marcasinaObjects: any[] = [
        { type: 'box', name: 'Columna frontal izquierda', dimensions: { width: tubo * 2, height: 2500, depth: tubo * 2 }, position: { x: -halfWidth + tubo, y: 1250, z: -marquesinaProfundidad/2 + tubo }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Columna frontal derecha', dimensions: { width: tubo * 2, height: 2500, depth: tubo * 2 }, position: { x: halfWidth - tubo, y: 1250, z: -marquesinaProfundidad/2 + tubo }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Viga frontal', dimensions: { width, height: tubo * 2, depth: tubo * 2 }, position: { x: 0, y: 2500, z: -marquesinaProfundidad/2 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Viga trasera', dimensions: { width, height: tubo * 2, depth: tubo * 2 }, position: { x: 0, y: 2500, z: marquesinaProfundidad/2 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Viga lateral izquierda', dimensions: { width: tubo * 2, height: tubo * 2, depth: marquesinaProfundidad }, position: { x: -halfWidth + tubo, y: 2500, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Viga lateral derecha', dimensions: { width: tubo * 2, height: tubo * 2, depth: marcasinaProfundidad }, position: { x: halfWidth - tubo, y: 2500, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Techo', dimensions: { width, height: 30, depth: marcasinaProfundidad }, position: { x: 0, y: 2520, z: 0 }, rotation: { x: 5, y: 0, z: 0 } },
      ]
      return marcasinaObjects

    default:
      return [
        { type: 'box', name: 'Marco superior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: halfHeight - tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Marco inferior', dimensions: { width, height: tubo, depth: tubo }, position: { x: 0, y: -halfHeight + tubo/2, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste izquierdo', dimensions: { width: tubo, height, depth: tubo }, position: { x: -halfWidth + tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste derecho', dimensions: { width: tubo, height, depth: tubo }, position: { x: halfWidth - tubo/2, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
        { type: 'box', name: 'Poste central', dimensions: { width: tubo, height, depth: tubo }, position: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0 } },
      ]
  }
}

// GET handler - returns all structure types
export async function GET(request: NextRequest) {
  return NextResponse.json({ 
    structures: STRUCTURE_TYPES,
    total: STRUCTURE_TYPES.length 
  })
}

// POST handler - generates structure based on type
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text, structureType } = body

    if (!structureType) {
      return NextResponse.json(
        { error: 'Se requiere el tipo de estructura' },
        { status: 400 }
      )
    }

    // Extract dimensions from text (use defaults if text is not provided)
    let dimensions = null
    if (text && typeof text === 'string' && text.trim().length > 0) {
      dimensions = extractDimensions(text)
    }
    const defaultDimensions = { width: 1000, height: 2000, unit: 'mm' }

    // Extract travesaños count (use 0 if text is not provided)
    let travesanos = 0
    if (text && typeof text === 'string' && text.trim().length > 0) {
      travesanos = extractTravesanos(text)
    }

    // Generate structure
    const objects = generateStructure(structureType, dimensions || defaultDimensions, travesanos)

    // Get structure name
    const structure = STRUCTURE_TYPES.find(s => s.id === structureType)

    return NextResponse.json({
      success: true,
      structureType: structureType,
      structureName: structure?.name || 'Estructura',
      description: text || '',
      dimensions: dimensions || defaultDimensions,
      travesanos,
      objects,
      totalObjects: objects.length
    })
  } catch (error: any) {
    console.error('Error generating structure:', error)
    return NextResponse.json(
      { error: error.message || 'Error al generar estructura' },
      { status: 500 }
    )
  }
}
