import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { jwt, sign } from 'hono/jwt'
import { drizzle } from 'drizzle-orm/d1'
import { eq } from 'drizzle-orm'
import { users, patientDetails, doctorDetails } from './schema'
import * as bcrypt from 'bcryptjs'

type Bindings = {
  DB: D1Database
  JWT_SECRET: string
}

type Variables = {
  jwtPayload: {
    id: string
    role: string
  }
}

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>()

app.use('*', cors({
  origin: ['http://localhost:5173', 'http://localhost:8787'],
  credentials: true,
}))

// Auto generate UUID polyfill for sqlite if not using crypto hook
function uuidv4() {
  return crypto.randomUUID();
}

app.post('/api/login', async (c) => {
  const { email, password } = await c.req.json()
  const db = drizzle(c.env.DB)

  const user = await db.select().from(users).where(eq(users.email, email)).get()

  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    return c.json({ error: 'Invalid credentials' }, 401)
  }

  const payload = {
    id: user.id,
    role: user.role,
    exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24, // 24 hours
  }

  const token = await sign(payload, c.env.JWT_SECRET || 'fallback-secret')

  // Set HTTPOnly cookie ideally, but for simplicity returning token for client to store
  // in real-world use setCookie(c, 'token', token, { httpOnly: true })
  return c.json({ token, role: user.role, name: user.name, id: user.id })
})

// Middleware to verify admin role
const adminMiddleware = async (c: any, next: any) => {
  const authHeader = c.req.header('Authorization')
  if (!authHeader?.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized' }, 401)
  }

  try {
    const token = authHeader.split(' ')[1]
    const jwtMiddleware = jwt({
      secret: c.env.JWT_SECRET || 'fallback-secret',
    })

    // Using hono's jwt middleware logic basically
    await jwtMiddleware(c, async () => { })
    const payload = c.get('jwtPayload')

    if (payload.role !== 'admin') {
      return c.json({ error: 'Forbidden: Admin access only' }, 403)
    }

    await next()
  } catch (e) {
    return c.json({ error: 'Unauthorized' }, 401)
  }
}

app.post('/api/admin/create-user', adminMiddleware, async (c) => {
  const body = await c.req.json()
  const db = drizzle(c.env.DB)

  try {
    const id = crypto.randomUUID()
    const passwordHash = bcrypt.hashSync(body.password, 10)

    // Insert base user
    await db.insert(users).values({
      id,
      email: body.email,
      name: body.name,
      passwordHash,
      role: body.role,
      createdAt: new Date(),
    })

    // Role specific
    if (body.role === 'patient') {
      await db.insert(patientDetails).values({
        userId: id,
        totalFeesPaid: Number(body.initialFeesPaid) || 0,
        medicalHistory: body.medicalHistory || '',
        treatmentStatus: 'Active',
      })
    } else if (body.role === 'doctor') {
      await db.insert(doctorDetails).values({
        userId: id,
        specialization: body.specialization || '',
        schedule: '{}',
      })
    }

    return c.json({ success: true, message: `Created ${body.role} successfully` })
  } catch (error: any) {
    return c.json({ error: error.message }, 400)
  }
})

// GET users for admin dashboard
app.get('/api/admin/users', adminMiddleware, async (c) => {
  const db = drizzle(c.env.DB)
  const allUsers = await db.select({
    id: users.id,
    name: users.name,
    email: users.email,
    role: users.role,
  }).from(users)

  // Aggregate stats
  const activePatients = allUsers.filter(u => u.role === 'patient').length
  const totalDoctors = allUsers.filter(u => u.role === 'doctor').length

  // Calculate revenue
  const patientsRecords = await db.select().from(patientDetails)
  const totalRevenue = patientsRecords.reduce((sum, p) => sum + (p.totalFeesPaid || 0), 0)

  return c.json({
    users: allUsers,
    stats: {
      activePatients,
      totalDoctors,
      totalRevenue
    }
  })
})

export default app
