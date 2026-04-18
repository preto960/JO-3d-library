import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { createPlanSchema } from '@/lib/plan-schemas'

export async function GET() {
  try {
    const plans = await db.savedPlan.findMany({
      orderBy: { updatedAt: 'desc' },
      select: {
        id: true,
        name: true,
        updatedAt: true,
        createdAt: true,
      },
    })
    return NextResponse.json({ plans })
  } catch (e) {
    console.error(e)
    return NextResponse.json(
      { error: 'No se pudieron cargar los planos. Revisá DATABASE_URL y que exista la tabla (prisma db push).' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json()
    const parsed = createPlanSchema.safeParse(json)
    if (!parsed.success) {
      const msg = parsed.error.issues.map((i) => i.message).join(' ')
      return NextResponse.json({ error: msg || 'Datos inválidos' }, { status: 400 })
    }
    const { name, objects, measurementUnit } = parsed.data
    const plan = await db.savedPlan.create({
      data: {
        name,
        objects,
        measurementUnit,
      },
    })
    return NextResponse.json({ plan })
  } catch (e) {
    console.error(e)
    return NextResponse.json({ error: 'No se pudo guardar el plano' }, { status: 500 })
  }
}
