'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, Sparkles, Send, BarChart3, Settings, Plus, Image, Video, Type } from 'lucide-react'
import { format } from 'date-fns'

interface Post {
  id: string
  title: string
  content: string
  platforms: string[]
  status: string
  scheduledAt?: string
  hashtags: string[]
  imageUrl?: string
  videoUrl?: string
}

export default function Dashboard() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>()
  
  // Form states
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('')
  const [contentType, setContentType] = useState('')
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([])

  const platforms = [
    { id: 'INSTAGRAM', name: 'Instagram', color: 'bg-pink-500' },
    { id: 'TWITTER', name: 'X (Twitter)', color: 'bg-black' },
    { id: 'FACEBOOK', name: 'Facebook', color: 'bg-blue-600' },
    { id: 'LINKEDIN', name: 'LinkedIn', color: 'bg-blue-700' },
    { id: 'TIKTOK', name: 'TikTok', color: 'bg-black' }
  ]

  // Load existing posts on component mount
  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts')
      const data = await response.json()
      if (data.success) {
        setPosts(data.posts)
      }
    } catch (error) {
      console.error('Failed to fetch posts:', error)
    }
  }

  const generateContent = async () => {
    if (!topic || !tone || !contentType || selectedPlatforms.length === 0) {
      alert('Please fill in all fields')
      return
    }

    setIsGenerating(true)
    
    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          tone,
          contentType,
          platforms: selectedPlatforms
        })
      })

      const data = await response.json()
      
      if (data.success) {
        setPosts(prev => [...data.posts, ...prev])
        setTopic('')
        setTone('')
        setContentType('')
        setSelectedPlatforms([])
      }
    } catch (error) {
      console.error('Generation error:', error)
      alert('Failed to generate content')
    } finally {
      setIsGenerating(false)
    }
  }

  const schedulePost = async (postId: string, date: Date) => {
    try {
      const response = await fetch('/api/schedule-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ postId, scheduledAt: date.toISOString() })
      })

      if (response.ok) {
        setPosts(prev => prev.map(post => 
          post.id === postId 
            ? { ...post, status: 'SCHEDULED', scheduledAt: date.toISOString() }
            : post
        ))
      }
    } catch (error) {
      console.error('Scheduling error:', error)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Content Pipeline</h1>
          <p className="text-slate-600">AI-powered social media content generation and scheduling</p>
        </div>

        <Tabs defaultValue="generate" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="generate" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Generate
            </TabsTrigger>
            <TabsTrigger value="content" className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              Content
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </TabsTrigger>
          </TabsList>

          {/* Generate Content Tab */}
          <TabsContent value="generate">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-500" />
                  Generate AI Content
                </CardTitle>
                <CardDescription>
                  Create engaging social media content with AI
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="topic">Content Topic</Label>
                      <Input
                        id="topic"
                        placeholder="e.g., sustainable fashion, productivity tips"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                      />
                    </div>

                    <div>
                      <Label htmlFor="tone">Tone</Label>
                      <Select value={tone} onValueChange={setTone}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select tone" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="professional">Professional</SelectItem>
                          <SelectItem value="casual">Casual</SelectItem>
                          <SelectItem value="funny">Funny</SelectItem>
                          <SelectItem value="inspirational">Inspirational</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="contentType">Content Type</Label>
                      <Select value={contentType} onValueChange={setContentType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select content type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="text">
                            <div className="flex items-center gap-2">
                              <Type className="w-4 h-4" />
                              Text Only
                            </div>
                          </SelectItem>
                          <SelectItem value="image">
                            <div className="flex items-center gap-2">
                              <Image className="w-4 h-4" />
                              Text + Image
                            </div>
                          </SelectItem>
                          <SelectItem value="video">
                            <div className="flex items-center gap-2">
                              <Video className="w-4 h-4" />
                              Video Script
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label>Target Platforms</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {platforms.map((platform) => (
                        <Button
                          key={platform.id}
                          variant={selectedPlatforms.includes(platform.id) ? "default" : "outline"}
                          size="sm"
                          onClick={() => {
                            setSelectedPlatforms(prev => 
                              prev.includes(platform.id)
                                ? prev.filter(p => p !== platform.id)
                                : [...prev, platform.id]
                            )
                          }}
                          className="justify-start"
                        >
                          <div className={`w-3 h-3 rounded-full ${platform.color} mr-2`} />
                          {platform.name}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={generateContent} 
                  disabled={isGenerating}
                  className="w-full"
                  size="lg"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                      Generating Content...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Generate Content
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Content Management Tab */}
          <TabsContent value="content">
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-semibold">Your Content</h2>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Manual Post
                </Button>
              </div>

              <div className="grid gap-6">
                {posts.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <Sparkles className="w-12 h-12 text-slate-400 mb-4" />
                      <h3 className="text-lg font-medium text-slate-600 mb-2">No content yet</h3>
                      <p className="text-slate-500 text-center">Generate your first AI-powered content to get started</p>
                    </CardContent>
                  </Card>
                ) : (
                  posts.map((post) => (
                    <Card key={post.id}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{post.title}</CardTitle>
                            <div className="flex gap-2 mt-2">
                              {post.platforms.map((platform) => {
                                const platformInfo = platforms.find(p => p.id === platform)
                                return (
                                  <Badge key={platform} variant="secondary" className="text-xs">
                                    <div className={`w-2 h-2 rounded-full ${platformInfo?.color} mr-1`} />
                                    {platformInfo?.name}
                                  </Badge>
                                )
                              })}
                            </div>
                          </div>
                          <Badge variant={post.status === 'SCHEDULED' ? 'default' : 'secondary'}>
                            {post.status}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <p className="text-slate-700">{post.content}</p>
                          
                          {post.hashtags.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {post.hashtags.map((hashtag, index) => (
                                <span key={index} className="text-blue-600 text-sm">
                                  #{hashtag}
                                </span>
                              ))}
                            </div>
                          )}

                          {post.imageUrl && (
                            <div className="w-full h-48 bg-slate-200 rounded-lg flex items-center justify-center">
                              <Image className="w-8 h-8 text-slate-400" />
                              <span className="ml-2 text-slate-500">Generated Image</span>
                            </div>
                          )}

                          {post.videoUrl && (
                            <div className="w-full p-4 bg-slate-100 rounded-lg">
                              <div className="flex items-center gap-2 mb-2">
                                <Video className="w-4 h-4 text-slate-600" />
                                <span className="text-sm font-medium text-slate-600">Video Script</span>
                              </div>
                              <p className="text-sm text-slate-700">{post.videoUrl}</p>
                            </div>
                          )}

                          <div className="flex gap-2 pt-4">
                            <Popover>
                              <PopoverTrigger asChild>
                                <Button variant="outline" size="sm">
                                  <CalendarIcon className="w-4 h-4 mr-2" />
                                  Schedule
                                </Button>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0">
                                <Calendar
                                  mode="single"
                                  selected={selectedDate}
                                  onSelect={(date) => {
                                    if (date) {
                                      setSelectedDate(date)
                                      schedulePost(post.id, date)
                                    }
                                  }}
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <Button variant="outline" size="sm">Edit</Button>
                            <Button variant="outline" size="sm">Duplicate</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <Card>
              <CardHeader>
                <CardTitle>Analytics Dashboard</CardTitle>
                <CardDescription>Track your content performance across platforms</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-600 mb-2">Analytics Coming Soon</h3>
                  <p className="text-slate-500">Connect your social media accounts to see detailed analytics</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Configure your content pipeline preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <Label htmlFor="openai-key">OpenAI API Key</Label>
                    <Input
                      id="openai-key"
                      type="password"
                      placeholder="sk-..."
                      className="mt-1"
                    />
                    <p className="text-sm text-slate-500 mt-1">
                      Required for AI content generation. Add your key to the .env file.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-medium mb-4">Social Media Connections</h3>
                    <div className="space-y-3">
                      {platforms.map((platform) => (
                        <div key={platform.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 rounded-full ${platform.color}`} />
                            <span>{platform.name}</span>
                          </div>
                          <Button variant="outline" size="sm">
                            Connect
                          </Button>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-slate-500 mt-2">
                      Social media integrations coming soon. Currently in demo mode.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
