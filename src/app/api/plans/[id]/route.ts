import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { updatePlanSchema } from '@/lib/plan-schemas'
import type { MeasurementUnit, MetalObject } from '@/types/metal-object'

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const plan = await db.savedPlan.findUnique({ where: { id } })
    if (!plan) {
      return NextResponse.json({ error: 'Plano no encontrado' }, { status: 404 })
    }
    const objects = plan.objects as unknown as MetalObject[]
    return NextResponse.json({
      plan: {
        id: plan.id,
        name: plan.name,
        objects,
        measurementUnit: plan.measurementUnit as MeasurementUnit,
        updatedAt: plan.updatedAt,
        createdAt: plan.createdAt,
      },
    })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'Error al leer el plano' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const json = await request.json()
    const parsed = updatePlanSchema.safeParse(json)
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join(' ')
      return NextResponse.json({ error: msg || 'Datos inválidos' }, { status: 400 })
    }
    const data = parsed.data
    if (Object.keys(data).length === 0) {
      return NextResponse.json({ error: 'Nada que actualizar' }, { status: 400 })
    }
    const plan = await db.savedPlan.update({
      where: { id },
      data,
    })
    return NextResponse.json({ plan })
  } catch (e: unknown) {
    console.error(e)
    if (typeof e === 'object' && e !== null && 'code' in e && (e as { code: string }).code === 'P2025') {
      return NextResponse.json({ error: 'Plano no encontrado' }, { status: 404 })
    }
    return NextResponse.json({ error: 'No se pudo actualizar el plano' }, { status: 500 })
  }
}
