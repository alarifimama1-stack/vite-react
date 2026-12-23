import { useEffect, useState } from 'react'
import { supabase } from './supabase'

type Order = {
  id: string
  customer_name: string
  contact: string
  items: {
    id: number
    name: string
    price: number
  }[]
  total: number
  status: string
  created_at: string
}

function Admin() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [sessionReady, setSessionReady] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [loginLoading, setLoginLoading] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setSessionReady(true)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  const login = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginLoading(true)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (error) {
      alert('فشل تسجيل الدخول: ' + error.message)
    }

    setLoginLoading(false)
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setOrders([])
  }

  const loadOrders = async () => {
    setLoading(true)

    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      alert('تعذر تحميل الطلبات: ' + error.message)
    } else {
      setOrders(data || [])
    }

    setLoading(false)
  }

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)

    if (error) {
      alert('تعذر تحديث حالة الطلب: ' + error.message)
      return
    }

    alert('تم تحديث حالة الطلب بنجاح')
    loadOrders()
  }

  useEffect(() => {
    if (user) {
      loadOrders()
    }
  }, [user])

  if (!sessionReady) {
    return <div>جاري التحقق من تسجيل الدخول...</div>
  }

  if (!user) {
    return (
      <div dir="rtl" style={{
        minHeight: '100vh',
        background: '#0b0b12',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px'
      }}>
        <form onSubmit={login} style={{
          background: '#171722',
          padding: '30px',
          borderRadius: '15px',
          width: '100%',
          maxWidth: '400px'
        }}>
          <h1>☈ VEGA CITY</h1>
          <h2>تسجيل دخول الإدارة</h2>

          <input
            type="email"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              boxSizing: 'border-box'
            }}
          />

          <input
            type="password"
            placeholder="كلمة المرور"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              boxSizing: 'border-box'
            }}
          />

          <button type="submit" disabled={loginLoading}>
            {loginLoading ? 'جاري الدخول...' : 'تسجيل الدخول'}
          </button>
        </form>
      </div>
    )
  }

  return (
    <div dir="rtl" style={{
      minHeight: '100vh',
      background: '#0b0b12',
      color: 'white',
      padding: '30px'
    }}>
      <h1>لوحة إدارة VEGA CITY</h1>
      <p>إدارة ومتابعة طلبات المتجر</p>

      <button onClick={logout}>
        تسجيل الخروج
      </button>

      <button onClick={loadOrders} style={{ marginRight: '10px' }}>
        تحديث الطلبات ↻
      </button>

      <h2>الطلبات ({orders.length})</h2>

      {loading ? (
        <p>جاري تحميل الطلبات...</p>
      ) : orders.length === 0 ? (
        <p>لا توجد طلبات حاليًا.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} style={{
            background: '#171722',
            border: '1px solid #303044',
            borderRadius: '12px',
            padding: '20px',
            marginTop: '15px'
          }}>
            <h3>طلب رقم #{order.id}</h3>
            <p>العميل: {order.customer_name}</p>
            <p>ديسكورد: {order.contact}</p>

            <p>المنتجات:</p>

            {order.items?.map((item, index) => (
              <p key={index}>
                {item.name} - {item.price} ريال
              </p>
            ))}

            <h3>الإجمالي: {order.total} ريال</h3>
            <p>الحالة: {order.status}</p>

            <div style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap'
            }}>
              <button onClick={() => updateStatus(order.id, 'accepted')}>
                قبول
              </button>

              <button onClick={() => updateStatus(order.id, 'rejected')}>
                رفض
              </button>

              <button onClick={() => updateStatus(order.id, 'completed')}>
                مكتمل
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default Admin
