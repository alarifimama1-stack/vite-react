
import { createHmac, timingSafeEqual } from 'node:crypto'

const COOKIE_NAME = 'vega_admin_session'
const SESSION_DURATION = 8 * 60 * 60 * 1000

function createToken() {
  const expires = Date.now() + SESSION_DURATION
  const secret = process.env.ADMIN_SESSION_SECRET!

  const signature = createHmac('sha256', secret)
    .update(String(expires))
    .digest('hex')

  return `${expires}.${signature}`
}

function verifyToken(token: string) {
  try {
    const [expires, signature] = token.split('.')
    const secret = process.env.ADMIN_SESSION_SECRET!

    if (!expires || !signature || Number(expires) < Date.now()) {
      return false
    }

    const expected = createHmac('sha256', secret)
      .update(expires)
      .digest('hex')

    return timingSafeEqual(
      Buffer.from(signature, 'hex'),
      Buffer.from(expected, 'hex')
    )
  } catch {
    return false
  }
}

export default function handler(req: any, res: any) {
  const secret = process.env.ADMIN_SESSION_SECRET

  if (!secret || !process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'Server configuration error' })
  }

  if (req.method === 'POST') {
    const { password } = req.body || {}

    if (typeof password !== 'string' ||
        password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'كلمة المرور غير صحيحة' })
    }

    res.setHeader('Set-Cookie',
      `${COOKIE_NAME}=${createToken()}; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=28800`
    )

    return res.status(200).json({ success: true })
  }

  if (req.method === 'GET') {
    const cookies = req.headers.cookie || ''
    const token = cookies
      .split(';')
      .map((item: string) => item.trim())
      .find((item: string) => item.startsWith(`${COOKIE_NAME}=`))
      ?.split('=')[1]

    return res.status(200).json({
      authenticated: token ? verifyToken(token) : false
    })
  }

  if (req.method === 'DELETE') {
    res.setHeader('Set-Cookie',
      `${COOKIE_NAME}=; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=0`
    )

    return res.status(200).json({ success: true })
  }

  res.setHeader('Allow', 'GET, POST, DELETE')
  return res.status(405).json({ error: 'Method not allowed' })
}
