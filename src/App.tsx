
import { useState } from 'react'
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  Navigate,
} from 'react-router-dom'
import './App.css'

const products = [
  {
    id: 1,
    name: 'باقة VIP',
    price: 50,
    description: 'مميزات VIP داخل المدينة',
    icon: '👑',
  },
  {
    id: 2,
    name: 'باقة ELITE',
    price: 100,
    description: 'مميزات حصرية ومتقدمة',
    icon: '💎',
  },
  {
    id: 3,
    name: 'باقة LEGEND',
    price: 150,
    description: 'تجربة مميزة داخل المدينة',
    icon: '⚡',
  },
]

type Product = typeof products[number]

function Navbar({ cartCount }: { cartCount: number }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon">V</span>
        <span>VEGA <b>CITY</b></span>
      </Link>

      <nav>
        <NavLink to="/" end>الرئيسية</NavLink>
        <NavLink to="/store">المتجر</NavLink>
        <NavLink to="/rules">القوانين</NavLink>
      </nav>

      <Link to="/store" className="discord-btn">
        🛒 السلة ({cartCount})
      </Link>
    </header>
  )
}

function Home() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-glow" />

        <div className="hero-content">
          <span className="tag">WELCOME TO VEGA CITY</span>

          <h1>
            عِش التجربة
            <br />
            <span>بطريقتك الخاصة</span>
          </h1>

          <p>
            عالمك الجديد يبدأ من هنا.
            اصنع قصتك، وابنِ مستقبلك في مدينة فيجا.
          </p>

          <div className="hero-buttons">
            <Link className="primary-btn" to="/store">
              استكشف المتجر
            </Link>

            <a
              className="secondary-btn"
              href="https://discord.com"
              target="_blank"
              rel="noreferrer"
            >
              انضم إلى Discord
            </a>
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

      <section className="features">
        <div className="section-heading">
          <span>DISCOVER VEGA</span>
          <h2>اكتشف المدينة</h2>
          <p>كل ما تحتاجه لتبدأ رحلتك في عالم فيجا.</p>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>المتجر</h3>
            <p>اكتشف الباقات والمنتجات المتاحة داخل المدينة.</p>
            <Link to="/store">زيارة المتجر ←</Link>
          </div>

          <div className="feature-card">
            <h3>القوانين</h3>
            <p>تعرف على أنظمة وقوانين المدينة.</p>
            <Link to="/rules">قراءة القوانين ←</Link>
          </div>

          <div className="feature-card">
            <h3>Discord</h3>
            <p>انضم إلى مجتمع VEGA CITY.</p>
            <a href="https://discord.com" target="_blank" rel="noreferrer">
              انضم الآن ←
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function Store({
  cart,
  addToCart,
  removeFromCart,
}: {
  cart: Product[]
  addToCart: (product: Product) => void
  removeFromCart: (index: number) => void
}) {
  const [showCart, setShowCart] = useState(false)

  const total = cart.reduce(
    (sum, product) => sum + product.price,
    0
  )

  return (
    <main className="store-section">
      <div className="section-heading">
        <span>VEGA STORE</span>
        <h2>متجر المدينة</h2>
        <p>اختر الباقة المناسبة لك واستمتع بمميزات المدينة.</p>
      </div>

      <div className="store-actions">
        <button
          className="cart-button"
          onClick={() => setShowCart(!showCart)}
        >
          🛒 سلة المشتريات ({cart.length})
        </button>
      </div>

      <div className="product-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <div className="product-icon">{product.icon}</div>
            <h3>{product.name}</h3>
            <p>{product.description}</p>

            <div className="product-price">
              {product.price} <small>ريال</small>
            </div>

            <button
              className="add-button"
              onClick={() => addToCart(product)}
            >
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

                  <button onClick={() => removeFromCart(index)}>
                    حذف
                  </button>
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
    </main>
  )
}

function Rules() {
  return (
    <main className="store-section">
      <div className="section-heading">
        <span>VEGA CITY RULES</span>
        <h2>قوانين المدينة</h2>
        <p>يرجى قراءة القوانين والالتزام بها قبل دخول المدينة.</p>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>القوانين العامة</h3>
          <p>قوانين وأنظمة الحياة الواقعية داخل المدينة.</p>
        </div>

        <div className="feature-card">
          <h3>قوانين الإجرام</h3>
          <p>الأنظمة الخاصة بالسرقات والأعمال الإجرامية.</p>
        </div>

        <div className="feature-card">
          <h3>قوانين الوظائف</h3>
          <p>الأنظمة الخاصة بالوظائف الحكومية والمدنية.</p>
        </div>
      </div>

      <p className="empty-cart" style={{ textAlign: 'center', marginTop: 35 }}>
        سيتم إضافة نصوص القوانين المعتمدة هنا.
      </p>
    </main>
  )
}

function Footer() {
  return (
    <footer>
      <div className="brand">
        VEGA <b>CITY</b>
      </div>

      <p>جميع الحقوق محفوظة © VEGA CITY 2026</p>
    </footer>
  )
}

function App() {
  const [cart, setCart] = useState<Product[]>([])

  const addToCart = (product: Product) => {
    setCart(current => [...current, product])
  }

  const removeFromCart = (index: number) => {
    setCart(current => current.filter((_, i) => i !== index))
  }

  return (
    <BrowserRouter>
      <div className="site">
        <Navbar cartCount={cart.length} />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/store"
            element={
              <Store
                cart={cart}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
              />
            }
          />

          <Route path="/rules" element={<Rules />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
