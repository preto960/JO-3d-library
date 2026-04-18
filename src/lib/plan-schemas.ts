import { z } from 'zod'

const vec3 = z.object({
  x: z.number(),
  y: z.number(),
  z: z.number(),
})

const dimensionsSchema = z
  .object({
    width: z.number().optional(),
    height: z.number().optional(),
    depth: z.number().optional(),
    radius: z.number().optional(),
    length: z.number().optional(),
    tubeRadius: z.number().optional(),
    thickness: z.number().optional(),
  })
  .partial()

export const metalObjectSchema = z.object({
  id: z.string(),
  type: z.enum(['box', 'cylinder', 'torus', 'sphere', 'tube', 'custom']),
  materialType: z.string(),
  name: z.string(),
  position: vec3,
  rotation: vec3,
  scale: vec3,
  dimensions: z
    .preprocess((v) => (v == null || typeof v !== 'object' ? {} : v), dimensionsSchema)
    .optional()
    .default({}),
  color: z.string(),
  material: z.enum(['steel', 'iron', 'aluminum', 'custom']).optional(),
})

export const createPlanSchema = z.object({
  name: z.string().trim().min(1, 'Nombre requerido').max(200),
  objects: z.array(metalObjectSchema),
  measurementUnit: z.enum(['mm', 'cm', 'm', 'in']).default('mm'),
})

export const updatePlanSchema = z.object({
  name: z.string().trim().min(1).max(200).optional(),
  objects: z.array(metalObjectSchema).optional(),
  measurementUnit: z.enum(['mm', 'cm', 'm', 'in']).optional(),
})

export const duplicatePlanSchema = z.object({
  name: z.string().trim().min(1, 'Nombre requerido').max(200),
})
