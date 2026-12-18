
import './App.css'

function App() {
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
              <button className="primary-btn">استكشف المدينة</button>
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

        <section className="features">
          <div className="section-heading">
            <span>DISCOVER VEGA</span>
            <h2>اكتشف المدينة</h2>
            <p>كل ما تحتاجه لتبدأ رحلتك في عالم فيجا.</p>
          </div>

          <div className="feature-grid">
            <div className="feature-card" id="store">
              <h3>المتجر</h3>
              <p>اكتشف الباقات والمنتجات المتاحة.</p>
              <a href="#store">استكشف المتجر ←</a>
            </div>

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
        <div className="brand">
          VEGA <b>CITY</b>
        </div>
        <p>جميع الحقوق محفوظة © VEGA CITY 2026</p>
      </footer>
    </div>
  )
}

export default App

