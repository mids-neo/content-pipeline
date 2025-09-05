# 🚀 Content Pipeline - AI Social Media Manager

An AI-powered social media content generation and scheduling platform built for individual creators. Generate engaging content for multiple platforms with AI, schedule posts, and manage your social media presence from one dashboard.

![Content Pipeline Demo](https://content-pipeline.lindy.site)

## ✨ Features

- **🤖 AI Content Generation**: Generate engaging posts using OpenAI GPT-4
- **🎨 Multi-Content Types**: Text posts, images with DALL-E, and video scripts
- **📱 Multi-Platform Support**: Instagram, X (Twitter), Facebook, LinkedIn, TikTok
- **📅 Smart Scheduling**: Calendar-based post scheduling
- **💾 Database Storage**: PostgreSQL with Prisma ORM
- **📊 Analytics Dashboard**: Track performance across platforms (coming soon)
- **🎯 Platform Optimization**: Content tailored for each platform's requirements
- **🌙 Modern UI**: Clean interface built with shadcn/ui and Tailwind CSS

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Lucide React icons
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL with Prisma ORM
- **AI Services**: OpenAI GPT-4 & DALL-E 3
- **Styling**: Tailwind CSS with custom design system
- **Package Manager**: Bun

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Bun
- PostgreSQL database
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd content-pipeline
   ```

2. **Install dependencies**
   ```bash
   bun install
   # or
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your values:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/content_pipeline"
   OPENAI_API_KEY="your-openai-api-key"
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   # Create database
   createdb content_pipeline
   
   # Run migrations
   bunx prisma migrate dev
   
   # Generate Prisma client
   bunx prisma generate
   ```

5. **Start the development server**
   ```bash
   bun dev
   # or
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## 📖 Usage

### Generating Content

1. **Navigate to the Generate tab**
2. **Fill in the form**:
   - Content Topic (e.g., "productivity tips for remote workers")
   - Tone (Professional, Casual, Funny, Inspirational)
   - Content Type (Text, Text + Image, Video Script)
   - Select target platforms
3. **Click "Generate Content"**
4. **View generated posts** in the Content tab

### Scheduling Posts

1. **Go to the Content tab**
2. **Click "Schedule"** on any post
3. **Select a date** from the calendar
4. **Post status** updates to "SCHEDULED"

### Platform-Specific Features

- **Instagram**: Up to 2,200 characters, 10 hashtags, image support
- **X (Twitter)**: 280 characters, 3 hashtags
- **Facebook**: Up to 63,206 characters, 5 hashtags
- **LinkedIn**: Up to 3,000 characters, 5 hashtags, professional tone
- **TikTok**: Up to 2,200 characters, 8 hashtags, video scripts

## 🗄️ Database Schema

```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  name      String?
  posts     Post[]
  campaigns Campaign[]
  analytics Analytics[]
}

model Post {
  id          String     @id @default(cuid())
  title       String
  content     String
  imageUrl    String?
  videoUrl    String?
  hashtags    String[]
  platforms   Platform[]
  status      PostStatus @default(DRAFT)
  scheduledAt DateTime?
  publishedAt DateTime?
  userId      String
  user        User       @relation(fields: [userId], references: [id])
}
```

## 🔧 API Endpoints

- `POST /api/generate-content` - Generate AI content
- `GET /api/posts` - Fetch user posts
- `POST /api/schedule-post` - Schedule a post

## 🎨 Design System

The app uses a custom design system inspired by modern SaaS applications:

- **Typography**: Inter font with optimized spacing
- **Colors**: Slate-based palette with blue accents
- **Components**: shadcn/ui with custom styling
- **Layout**: Responsive grid system
- **Icons**: Lucide React icon library

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your GitHub repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## 🔮 Roadmap

- [ ] **Social Media API Integration** (Instagram, Twitter, etc.)
- [ ] **Advanced Analytics** with charts and insights
- [ ] **Team Collaboration** features
- [ ] **Content Templates** and saved prompts
- [ ] **Bulk Operations** for managing multiple posts
- [ ] **AI Image Editing** and customization
- [ ] **Video Generation** with AI
- [ ] **Content Calendar** view
- [ ] **Performance Optimization** suggestions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com) for GPT-4 and DALL-E APIs
- [shadcn/ui](https://ui.shadcn.com) for beautiful UI components
- [Prisma](https://prisma.io) for database management
- [Next.js](https://nextjs.org) for the amazing framework

## 📞 Support

If you have any questions or need help, please:
- Open an issue on GitHub
- Check the documentation
- Join our community discussions

---

**Built with ❤️ for content creators**
