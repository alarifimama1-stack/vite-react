
import { useState } from 'react'
import './App.css'
import { supabase } from './supabase'
import Admin from './Admin'

type Product = {
  id: number
  name: string
  category: string
  price: number
  description: string
  icon: string
  color: string
}

const products: Product[] = [
  {
    id: 1,
    name: 'باقة VIP',
    category: 'الباقات',
    price: 50,
    description: 'احصل على مميزات VIP واستمتع بتجربة مختلفة داخل المدينة.',
    icon: '👑',
    color: 'purple',
  },
  {
    id: 2,
    name: 'باقة ELITE',
    category: 'الباقات',
    price: 100,
    description: 'مميزات حصرية تمنحك تجربة متقدمة داخل المدينة.',
    icon: '💎',
    color: 'blue',
  },
  {
    id: 3,
    name: 'باقة LEGEND',
    category: 'الباقات',
    price: 150,
    description: 'الباقة المميزة لعشاق التميز في VEGA CITY.',
    icon: '⚡',
    color: 'pink',
  },
  {
    id: 4,
    name: 'سيارة مميزة',
    category: 'المركبات',
    price: 75,
    description: 'أضف مركبة مميزة إلى تجربتك داخل المدينة.',
    icon: '🏎️',
    color: 'blue',
  },
  {
    id: 5,
    name: 'مبلغ مالي',
    category: 'الأموال',
    price: 30,
    description: 'منتج مالي خاص بالمدينة.',
    icon: '💰',
    color: 'purple',
  },
  {
    id: 6,
    name: 'مميزات خاصة',
    category: 'المميزات',
    price: 60,
    description: 'احصل على مميزات إضافية داخل المدينة.',
    icon: '✨',
    color: 'pink',
  },
]

const categories = ['الكل', 'الباقات', 'المركبات', 'الأموال', 'المميزات']

function App() {
  const [cart, setCart] = useState<Product[]>([])
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showCart, setShowCart] = useState(false)
  const [showCheckout, setShowCheckout] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [discordId, setDiscordId] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [category, setCategory] = useState('الكل')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')

  if (window.location.pathname === '/admin') {
    return <Admin />
  }

  const filteredProducts = products.filter(product => {
    const matchesCategory = category === 'الكل' || product.category === category
    const matchesSearch = product.name.includes(search)
    return matchesCategory && matchesSearch
  })

  const total = cart.reduce((sum, product) => sum + product.price, 0)

  const notify = (message: string) => {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 3500)
  }

  const addToCart = (product: Product) => {
    setCart(current => [...current, product])
    setSelectedProduct(null)
    notify(`تمت إضافة ${product.name} إلى السلة`)
  }

  const removeFromCart = (index: number) => {
    setCart(current => current.filter((_, i) => i !== index))
  }

  const submitOrder = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!customerName.trim() || !discordId.trim()) {
      notify('يرجى تعبئة جميع البيانات')
      return
    }

    if (cart.length === 0) {
      notify('السلة فارغة')
      return
    }

    setSubmitting(true)

    const { error } = await supabase.from('orders').insert([
      {
        customer_name: customerName.trim(),
        contact: discordId.trim(),
        items: cart.map(product => ({
          id: product.id,
          name: product.name,
          price: product.price,
        })),
        total,
        status: 'pending',
      },
    ])

    setSubmitting(false)

    if (error) {
      console.error('Order error:', error)
      notify('تعذر إرسال الطلب. حاول مرة أخرى.')
      return
    }

    setCart([])
    setCustomerName('')
    setDiscordId('')
    setShowCheckout(false)
    notify('تم إرسال طلبك بنجاح!')
  }

  return (
    <div className="shop">

      <header className="shop-navbar">
        <a href="#" className="shop-brand">
          <span className="brand-logo">V</span>
          <span>VEGA <b>CITY</b></span>
        </a>

        <div className="navbar-label">
          <span className="online-dot" />
          متجر المدينة الرسمي
        </div>

        <button className="navbar-cart" onClick={() => setShowCart(true)}>
          <span>🛒</span>
          السلة
          <b>{cart.length}</b>
        </button>
      </header>

      <main>
        <section className="shop-hero">
          <div className="hero-decoration decoration-one" />
          <div className="hero-decoration decoration-two" />

          <div className="shop-hero-content">
            <span className="hero-label">OFFICIAL VEGA STORE</span>
            <h1>
              ارتقِ بتجربتك في
              <br />
              <span>VEGA CITY</span>
            </h1>
            <p>
              اكتشف الباقات والمميزات الحصرية،
              واختر ما يناسب تجربتك داخل المدينة.
            </p>

            <button
              className="hero-shop-button"
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            >
              تصفح المنتجات <span>←</span>
            </button>
          </div>

          <div className="hero-emblem">
            <div className="emblem-inner">
              <span>V</span>
              <small>VEGA CITY</small>
            </div>
          </div>
        </section>

        <section className="shop-content" id="products">
          <div className="shop-heading">
            <div>
              <span className="heading-label">EXPLORE OUR STORE</span>
              <h2>تسوق المنتجات</h2>
              <p>كل ما تحتاجه لتطوير تجربتك داخل المدينة.</p>
            </div>
            <div className="products-count">
              {filteredProducts.length} منتجات
            </div>
          </div>

          <div className="shop-toolbar">
            <div className="category-list">
              {categories.map(item => (
                <button
                  key={item}
                  className={category === item ? 'category active' : 'category'}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <input
              className="shop-search"
              type="text"
              placeholder="ابحث عن منتج..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </div>

          <div className="shop-grid">
            {filteredProducts.map(product => (
              <article className="shop-product" key={product.id}>
                <button
                  className={`product-visual ${product.color}`}
                  onClick={() => setSelectedProduct(product)}
                  aria-label={`عرض ${product.name}`}
                >
                  <span className="product-category">{product.category}</span>
                  <span className="product-art">{product.icon}</span>
                  <span className="visual-brand">VEGA CITY</span>
                </button>

                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                  </div>

                  <div className="product-bottom">
                    <div className="price">
                      <strong>{product.price}</strong>
                      <small>ر.س</small>
                    </div>

                    <button
                      className="product-details"
                      onClick={() => setSelectedProduct(product)}
                    >
                      التفاصيل
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              لا توجد منتجات مطابقة لبحثك.
            </div>
          )}
        </section>
      </main>

      <footer className="shop-footer">
        <div className="shop-brand">
          <span className="brand-logo">V</span>
          <span>VEGA <b>CITY</b></span>
        </div>
        <p>جميع الحقوق محفوظة © VEGA CITY 2026</p>
      </footer>

      {notice && <div className="shop-notice">{notice}</div>}

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={event => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>✕</button>

            <div className={`modal-visual ${selectedProduct.color}`}>
              {selectedProduct.icon}
            </div>

            <span className="heading-label">{selectedProduct.category}</span>
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.description}</p>

            <div className="modal-price">
              {selectedProduct.price} ريال
            </div>

            <button
              className="modal-add"
              onClick={() => addToCart(selectedProduct)}
            >
              إضافة إلى السلة
            </button>
          </div>
        </div>
      )}

      {showCart && (
        <div className="cart-overlay" onClick={() => setShowCart(false)}>
          <aside className="cart-drawer" onClick={event => event.stopPropagation()}>
            <div className="cart-title">
              <div>
                <span className="heading-label">YOUR CART</span>
                <h2>سلة المشتريات</h2>
              </div>
              <button onClick={() => setShowCart(false)}>✕</button>
            </div>

            <div className="cart-products">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <span>🛒</span>
                  <h3>سلتك فارغة</h3>
                  <p>ابدأ بإضافة المنتجات التي تعجبك.</p>
                </div>
              ) : (
                cart.map((product, index) => (
                  <div className="cart-product" key={`${product.id}-${index}`}>
                    <span className="cart-product-icon">{product.icon}</span>
                    <div className="cart-product-info">
                      <strong>{product.name}</strong>
                      <span>{product.price} ريال</span>
                    </div>
                    <button onClick={() => removeFromCart(index)}>حذف</button>
                  </div>
                ))
              )}
            </div>

            <div className="cart-summary">
              <div className="cart-total">
                <span>الإجمالي</span>
                <strong>{total} ريال</strong>
              </div>

              <button
                className="checkout-button"
                disabled={cart.length === 0}
                onClick={() => {
                  setShowCart(false)
                  setShowCheckout(true)
                }}
              >
                إتمام الطلب
              </button>

              <small>سيتم إرسال طلبك إلى إدارة VEGA CITY.</small>
            </div>
          </aside>
        </div>
      )}

      {showCheckout && (
        <div className="modal-overlay" onClick={() => !submitting && setShowCheckout(false)}>
          <div
            className="product-modal"
            onClick={event => event.stopPropagation()}
            style={{ maxWidth: '450px', width: '90%' }}
          >
            <button
              className="modal-close"
              onClick={() => setShowCheckout(false)}
              disabled={submitting}
            >
              ✕
            </button>

            <span className="heading-label">VEGA CITY ORDER</span>
            <h2>إكمال الطلب</h2>
            <p>أدخل بياناتك لإرسال الطلب إلى الإدارة.</p>

            <form onSubmit={submitOrder}>
              <label style={{ display: 'block', textAlign: 'right', margin: '18px 0 7px' }}>
                الاسم
              </label>
              <input
                type="text"
                value={customerName}
                onChange={event => setCustomerName(event.target.value)}
                placeholder="اكتب اسمك"
                required
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: '13px',
                  borderRadius: '10px',
                  border: '1px solid #555',
                  background: '#171721',
                  color: 'white',
                  boxSizing: 'border-box',
                }}
              />

              <label style={{ display: 'block', textAlign: 'right', margin: '18px 0 7px' }}>
                آيدي الديسكورد
              </label>
              <input
                type="text"
                value={discordId}
                onChange={event => setDiscordId(event.target.value)}
                placeholder="اكتب Discord ID"
                required
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: '13px',
                  borderRadius: '10px',
                  border: '1px solid #555',
                  background: '#171721',
                  color: 'white',
                  boxSizing: 'border-box',
                }}
              />

              <div style={{ margin: '18px 0', textAlign: 'right' }}>
                <strong>إجمالي الطلب: {total} ريال</strong>
              </div>

              <button
                type="submit"
                className="modal-add"
                disabled={submitting}
                style={{ width: '100%' }}
              >
                {submitting ? 'جاري إرسال الطلب...' : 'إرسال الطلب'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
