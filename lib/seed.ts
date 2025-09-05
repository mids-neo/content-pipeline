import { prisma } from './db'

export async function createDemoUser() {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { id: 'demo-user' }
    })

    if (!existingUser) {
      await prisma.user.create({
        data: {
          id: 'demo-user',
          email: 'demo@example.com',
          name: 'Demo User'
        }
      })
    }
  } catch (error) {
    console.log('Demo user already exists or error creating:', error)
  }
}
