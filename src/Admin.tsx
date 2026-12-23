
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
    loadOrders()
  }, [])

  return (
    <div dir="rtl" style={{
      minHeight: '100vh',
      background: '#0b0b12',
      color: 'white',
      padding: '30px'
    }}>
      <h1>لوحة إدارة VEGA CITY</h1>
      <p>إدارة ومتابعة طلبات المتجر</p>

      <button onClick={loadOrders}>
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
