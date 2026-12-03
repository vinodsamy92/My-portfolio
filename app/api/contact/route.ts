import { NextResponse } from 'next/server'
import { handleContact } from '@/lib/contact-handler'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  const result = await handleContact(request)
  return NextResponse.json(result.body, { status: result.status })
}
