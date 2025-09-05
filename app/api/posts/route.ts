import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    // Ensure demo user exists
    const demoUserId = 'demo-user'
    await prisma.user.upsert({
      where: { id: demoUserId },
      update: {},
      create: {
        id: demoUserId,
        email: 'demo@example.com',
        name: 'Demo User'
      }
    })

    const posts = await prisma.post.findMany({
      where: {
        userId: demoUserId
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json({
      success: true,
      posts
    })

  } catch (error) {
    console.error('Fetch posts error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    )
  }
}
