import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { duplicatePlanSchema } from '@/lib/plan-schemas'

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params
    const json = await request.json().catch(() => ({}))
    const parsed = duplicatePlanSchema.safeParse(json)
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join(' ')
      return NextResponse.json({ error: msg || 'Nombre inválido' }, { status: 400 })
    }
    const source = await db.savedPlan.findUnique({ where: { id } })
    if (!source) {
      return NextResponse.json({ error: 'Plano origen no encontrado' }, { status: 404 })
    }
    const plan = await db.savedPlan.create({
      data: {
        name: parsed.data.name,
        objects: source.objects,
        measurementUnit: source.measurementUnit,
      },
    })
    return NextResponse.json({ plan })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'No se pudo duplicar el plano' }, { status: 500 })
  }
}
