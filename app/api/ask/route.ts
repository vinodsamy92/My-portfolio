import { NextResponse } from 'next/server'
import { handleAsk } from '@/lib/ask/handler'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const result = await handleAsk(request)
  return NextResponse.json(result.body, { status: result.status })
}
