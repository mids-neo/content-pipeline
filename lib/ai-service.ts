import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'demo-key',
})

export interface ContentRequest {
  topic: string
  platform: string
  tone: 'professional' | 'casual' | 'funny' | 'inspirational'
  contentType: 'text' | 'image' | 'video'
}

export interface GeneratedContent {
  text: string
  hashtags: string[]
  imagePrompt?: string
  videoScript?: string
}

export async function generateContent(request: ContentRequest): Promise<GeneratedContent> {
  const platformSpecs = {
    INSTAGRAM: { maxLength: 2200, hashtagCount: 10 },
    TWITTER: { maxLength: 280, hashtagCount: 3 },
    FACEBOOK: { maxLength: 63206, hashtagCount: 5 },
    LINKEDIN: { maxLength: 3000, hashtagCount: 5 },
    TIKTOK: { maxLength: 2200, hashtagCount: 8 }
  }

  const spec = platformSpecs[request.platform as keyof typeof platformSpecs] || platformSpecs.INSTAGRAM

  const prompt = `Create engaging ${request.tone} social media content for ${request.platform} about "${request.topic}".

Requirements:
- Maximum ${spec.maxLength} characters
- Include ${spec.hashtagCount} relevant hashtags
- Tone: ${request.tone}
- Platform: ${request.platform}

${request.contentType === 'image' ? 'Also provide a detailed image generation prompt.' : ''}
${request.contentType === 'video' ? 'Also provide a video script outline.' : ''}

Format your response as JSON with the following structure:
{
  "text": "main content text",
  "hashtags": ["hashtag1", "hashtag2", ...],
  ${request.contentType === 'image' ? '"imagePrompt": "detailed image prompt",' : ''}
  ${request.contentType === 'video' ? '"videoScript": "video script outline",' : ''}
}`

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "system",
          content: "You are an expert social media content creator. Always respond with valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
    })

    const response = completion.choices[0]?.message?.content
    if (!response) throw new Error('No response from AI')

    return JSON.parse(response)
  } catch (error) {
    console.error('AI generation error:', error)
    // Fallback content
    return {
      text: `Check out this amazing content about ${request.topic}! 🚀`,
      hashtags: [`#${request.topic.replace(/\s+/g, '')}`, '#content', '#socialmedia'],
      ...(request.contentType === 'image' && { 
        imagePrompt: `A vibrant, engaging image related to ${request.topic}` 
      }),
      ...(request.contentType === 'video' && { 
        videoScript: `Introduction about ${request.topic}, main points, call to action` 
      })
    }
  }
}

export async function generateImage(prompt: string): Promise<string> {
  try {
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: prompt,
      size: "1024x1024",
      quality: "standard",
      n: 1,
    })

    return response.data[0]?.url || ''
  } catch (error) {
    console.error('Image generation error:', error)
    return `https://via.placeholder.com/1024x1024/6366f1/ffffff?text=${encodeURIComponent('AI Generated Image')}`
  }
}
