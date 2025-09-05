import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { generateContent, generateImage } from '@/lib/ai-service'

export async function POST(request: NextRequest) {
  try {
    const { topic, tone, contentType, platforms } = await request.json()

    if (!topic || !tone || !contentType || !platforms?.length) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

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

    const generatedPosts = []

    // Generate content for each platform
    for (const platform of platforms) {
      const content = await generateContent({
        topic,
        platform,
        tone,
        contentType
      })

      let imageUrl = null
      if (contentType === 'image' && content.imagePrompt) {
        imageUrl = await generateImage(content.imagePrompt)
      }

      // Create post in database
      const post = await prisma.post.create({
        data: {
          title: `${topic} - ${platform}`,
          content: content.text,
          hashtags: content.hashtags,
          platforms: [platform],
          status: 'DRAFT',
          imageUrl,
          videoUrl: contentType === 'video' ? content.videoScript : null,
          userId: demoUserId
        }
      })

      generatedPosts.push(post)
    }

    return NextResponse.json({
      success: true,
      posts: generatedPosts
    })

  } catch (error) {
    console.error('Content generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}
