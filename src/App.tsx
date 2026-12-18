
import { useState } from 'react'
import './App.css'

const products = [
  { id: 1, name: 'باقة VIP', price: 50, description: 'مميزات VIP داخل المدينة', icon: '👑' },
  { id: 2, name: 'باقة ELITE', price: 100, description: 'مميزات حصرية ومتقدمة', icon: '💎' },
  { id: 3, name: 'باقة LEGEND', price: 150, description: 'تجربة مميزة داخل المدينة', icon: '⚡' },
]

function App() {
  const [cart, setCart] = useState<typeof products>([])
  const [showCart, setShowCart] = useState(false)
  const [notice, setNotice] = useState('')

  const addToCart = (product: typeof products[number]) => {
    setCart([...cart, product])
    setNotice('تمت إضافة المنتج إلى السلة بنجاح')
    setTimeout(() => setNotice(''), 2500)
  }

  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index))
  }

  const total = cart.reduce((sum, product) => sum + product.price, 0)

  return (
    <div className="site">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">V</span>
          <span>VEGA <b>CITY</b></span>
        </div>

        <nav>
          <a href="#home">الرئيسية</a>
          <a href="#store">المتجر</a>
          <a href="#rules">القوانين</a>
          <a href="#support">الدعم الفني</a>
        </nav>

        <button className="discord-btn">
          تسجيل الدخول عبر Discord
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow"></div>
          <div className="hero-content">
            <span className="tag">WELCOME TO VEGA CITY</span>
            <h1>عِش التجربة<br /><span>بطريقتك الخاصة</span></h1>
            <p>عالمك الجديد يبدأ من هنا. اصنع قصتك، وابنِ مستقبلك في مدينة فيجا.</p>
            <div className="hero-buttons">
              <a className="primary-btn" href="#store">استكشف المتجر</a>
              <button className="secondary-btn">انضم إلى Discord</button>
            </div>
          </div>
        </section>

        <section className="stats">
          <div className="stat-card">
            <span>حالة السيرفر</span>
            <strong>قريباً</strong>
          </div>
          <div className="stat-card">
            <span>عدد اللاعبين</span>
            <strong>---</strong>
          </div>
          <div className="stat-card">
            <span>المدينة</span>
            <strong>VEGA CITY</strong>
          </div>
        </section>

        <section className="store-section" id="store">
          <div className="section-heading">
            <span>VEGA STORE</span>
            <h2>متجر المدينة</h2>
            <p>اختر الباقة المناسبة لك واستمتع بمميزات المدينة.</p>
          </div>

          <div className="store-actions">
            <button className="cart-button" onClick={() => setShowCart(!showCart)}>
              🛒 سلة المشتريات ({cart.length})
            </button>
          </div>

          {notice && <div className="store-notice">{notice}</div>}

          <div className="product-grid">
            {products.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-icon">{product.icon}</div>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-price">{product.price} <small>ريال</small></div>
                <button className="add-button" onClick={() => addToCart(product)}>
                  إضافة إلى السلة +
                </button>
              </div>
            ))}
          </div>

          {showCart && (
            <div className="cart-panel">
              <div className="cart-header">
                <h3>سلة المشتريات</h3>
                <button onClick={() => setShowCart(false)}>✕</button>
              </div>

              {cart.length === 0 ? (
                <p className="empty-cart">السلة فارغة حالياً.</p>
              ) : (
                <>
                  {cart.map((product, index) => (
                    <div className="cart-item" key={`${product.id}-${index}`}>
                      <div>
                        <strong>{product.name}</strong>
                        <p>{product.price} ريال</p>
                      </div>
                      <button onClick={() => removeFromCart(index)}>حذف</button>
                    </div>
                  ))}

                  <div className="cart-total">
                    <span>الإجمالي</span>
                    <strong>{total} ريال</strong>
                  </div>

                  <button
                    className="checkout-button"
                    onClick={() => alert('خدمة الدفع غير مفعّلة حالياً.')}
                  >
                    إتمام الدفع
                  </button>
                </>
              )}
            </div>
          )}
        </section>

        <section className="features">
          <div className="section-heading">
            <span>DISCOVER VEGA</span>
            <h2>اكتشف المدينة</h2>
            <p>كل ما تحتاجه لتبدأ رحلتك في عالم فيجا.</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card" id="rules">
              <h3>القوانين</h3>
              <p>تعرف على قوانين المدينة قبل دخولك.</p>
              <a href="#rules">عرض القوانين ←</a>
            </div>
            <div className="feature-card" id="support">
              <h3>الدعم الفني</h3>
              <p>نحن هنا لمساعدتك وحل مشاكلك.</p>
              <a href="#support">تواصل معنا ←</a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="brand">VEGA <b>CITY</b></div>
        <p>جميع الحقوق محفوظة © VEGA CITY 2026</p>
      </footer>
    </div>
  )
}

export default App


