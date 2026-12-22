export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { password } = req.body || {}

  if (!process.env.ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'Server configuration error' })
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'كلمة المرور غير صحيحة' })
  }

  return res.status(200).json({ success: true })
}
