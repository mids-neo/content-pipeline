import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { postId, scheduledAt } = await request.json()

    if (!postId || !scheduledAt) {
      return NextResponse.json(
        { error: 'Missing postId or scheduledAt' },
        { status: 400 }
      )
    }

    const updatedPost = await prisma.post.update({
      where: { id: postId },
      data: {
        scheduledAt: new Date(scheduledAt),
        status: 'SCHEDULED'
      }
    })

    return NextResponse.json({
      success: true,
      post: updatedPost
    })

  } catch (error) {
    console.error('Scheduling error:', error)
    return NextResponse.json(
      { error: 'Failed to schedule post' },
      { status: 500 }
    )
  }
}
