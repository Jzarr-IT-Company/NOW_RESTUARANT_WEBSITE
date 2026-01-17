import { useEffect, useState } from 'react'
import './App.css'

const restaurants = [
  {
    name: 'Okra',
    location: 'Clifton, Karachi',
    tags: ['Mediterranean', 'Seasonal produce', 'Chef-led'],
    items: ['Wood-fired prawns', 'Smoked burrata salad', 'Olive tapenade flatbread'],
    rating: '4.8',
    wait: '10 min',
    vibe: 'Open kitchen, terracotta, intimate service',
  },
  {
    name: 'Fuchsia',
    location: 'DHA, Karachi',
    tags: ['Modern Asian', 'Small plates', 'Vegan-friendly'],
    items: ['Thai basil beef', 'Tamaring glazed wings', 'Coconut lemongrass soup'],
    rating: '4.7',
    wait: '9 min',
    vibe: 'Magenta glow, bamboo, buzzy nights',
  },
  {
    name: 'Kolachi',
    location: 'Do Darya, Karachi',
    tags: ['Grill', 'Sea breeze', 'Family style'],
    items: ['Charcoal seekh kabab', 'Grilled red snapper', 'Smoky beef handi'],
    rating: '4.6',
    wait: '14 min',
    vibe: 'Waterfront decks, charcoal smoke, skyline views',
  },
  {
    name: 'Cafe Flo',
    location: 'Clifton, Karachi',
    tags: ['French', 'Brasserie', 'Patio'],
    items: ['Steak frites', 'Goat cheese tart', 'Classic crème brûlée'],
    rating: '4.9',
    wait: '7 min',
    vibe: 'White stone, brass mirrors, airy courtyard',
  },
]

const menuHighlights = [
  { name: 'Coal-roasted octopus', detail: 'Black garlic, smoked potato, chili oil' },
  { name: 'Red miso ribeye', detail: 'Charred spring onion, sesame ash, shoyu jus' },
  { name: 'Bitter chocolate tart', detail: 'Sea salt caramel, burnt vanilla cream' },
  { name: 'Heirloom tomato crudo', detail: 'Yuzu kosho, crispy capers, olive dust' },
]

const flowSteps = [
  'Pick a restaurant profile that fits tonight’s mood.',
  'Select table, time, and party size in one glance.',
  'Add signature dishes to queue so the kitchen can stage.',
  'Arrive to a ready table — no app download needed.',
]

const featuredPlates = [
  {
    name: 'Smoked burrata salad',
    restaurant: 'Okra',
    detail: 'Heirloom tomatoes, basil oil, ember char',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Thai basil beef',
    restaurant: 'Fuchsia',
    detail: 'Wok-seared, holy basil, bird’s eye chili',
    image:
      'https://images.unsplash.com/photo-1604908177225-85a3027e7e26?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Charcoal seekh kabab',
    restaurant: 'Kolachi',
    detail: 'Smoky beef, mint raita, crisp onions',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Steak frites',
    restaurant: 'Cafe Flo',
    detail: 'Peppercorn jus, herb fries, watercress',
    image:
      'https://images.unsplash.com/photo-1559050019-6b509a68e480?auto=format&fit=crop&w=900&q=80',
  },
]

function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [karachiTime, setKarachiTime] = useState(() =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Karachi',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date()),
  )

  useEffect(() => {
    const timer = setInterval(() => {
      setKarachiTime(
        new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date()),
      )
    }, 30000)

    return () => clearInterval(timer)
  }, [])

  const handleJoin = (event) => {
    event.preventDefault()
    if (!email.trim()) return
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 3200)
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">
          <div className="mark">now.</div>
          <span className="meta">Karachi tables</span>
        </div>
        <nav className="nav">
          <a href="#restaurants">Rooms</a>
          <a href="#booking">How it works</a>
          <a href="#menu">Menu</a>
          <a href="#notify">Updates</a>
        </nav>
        <div className="nav-actions">
          <span className="pill ghost micro-pill">KHI</span>
          <a className="pill primary" href="#booking">
            Book Karachi
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="hero">
          <div className="hero-copy">
            <div className="badge">Karachi • bookings open nightly</div>
            <h1>
              Reserve a table before the craving hits.
              <span className="accent"> Instant confirmation.</span>
            </h1>
            <p className="lede">
              Karachi’s modern dining rooms — preview each room, pick your table, and stage your
              first round of plates before you arrive.
            </p>
            <div className="cta-row">
              <a className="pill primary" href="#booking">
                Book a table
              </a>
              <a className="pill outline" href="#restaurants">
                Browse profiles
              </a>
            </div>
            <div className="stats">
              <div>
                <span className="stat-number">38</span>
                <span className="stat-label">rooms live</span>
              </div>
              <div>
                <span className="stat-number">9.4</span>
                <span className="stat-label">guest happiness</span>
              </div>
              <div>
                <span className="stat-number"><span className="accent-dot" /> under 15m</span>
                <span className="stat-label">average hold</span>
              </div>
              <div>
                <span className="stat-number">{karachiTime}</span>
                <span className="stat-label">Live time • Karachi</span>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-header">
              <span>Tonight</span>
              <span className="tiny">auto-sync</span>
            </div>
            <div className="panel-body">
              <div className="panel-row">
                <div>
                  <p className="label">Party</p>
                  <p className="value">4 guests</p>
                </div>
                <div>
                  <p className="label">Time</p>
                  <p className="value">7:45 pm</p>
                </div>
              </div>
              <div className="panel-row">
                <div>
                  <p className="label">Restaurant</p>
                  <p className="value">Marée Rouge</p>
                  <p className="micro">Corner booth • Sommelier pairing</p>
                </div>
              </div>
              <div className="panel-row surface">
                <div>
                  <p className="label">Plates queued</p>
                  <p className="value">3</p>
                  <p className="micro">chef will stage courses</p>
                </div>
                <button className="pill mini">Adjust</button>
              </div>
            </div>
            <div className="panel-footer">
              <p className="micro">No prepayment • instant confirmation</p>
              <button className="pill primary wide">Hold this table</button>
            </div>
          </div>
        </section>

        <section className="section" id="restaurants">
          <div className="section-head">
            <div>
              <p className="eyebrow">Featured Karachi dining rooms</p>
              <h2>Profiles built for choosing the right room in Pakistan.</h2>
            </div>
            <a className="pill outline" href="#booking">
              Reserve now
            </a>
          </div>
          <div className="grid">
            {restaurants.map((restaurant) => (
              <article className="card" key={restaurant.name}>
                <div className="card-top">
                  <div className="chip">{restaurant.rating} rating</div>
                  <div className="chip ghost">{restaurant.wait} wait</div>
                </div>
                <h3>{restaurant.name}</h3>
                <p className="muted">{restaurant.location}</p>
                <p className="vibe">{restaurant.vibe}</p>
                <div className="tag-row">
                  {restaurant.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="item-row">
                  {restaurant.items.map((item) => (
                    <span className="item-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="card-footer">
                  <span className="micro">Tables released hourly</span>
                  <button className="pill ghost">Select</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="booking">
          <div className="section-head">
            <div>
              <p className="eyebrow">How it works</p>
              <h2>Reserve, pre-stage dishes, and arrive to a ready table.</h2>
            </div>
          </div>
          <div className="flow">
            {flowSteps.map((step, index) => (
              <div className="flow-step" key={step}>
                <div className="number">0{index + 1}</div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section surface" id="menu">
          <div className="section-head">
            <div>
              <p className="eyebrow">Menu preview</p>
              <h2>Queue signature dishes before you sit.</h2>
            </div>
            <span className="chip">Chef-driven</span>
          </div>
          <div className="menu">
            {menuHighlights.map((item) => (
              <div className="menu-item" key={item.name}>
                <p className="menu-name">{item.name}</p>
                <p className="menu-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="plates">
          <div className="section-head">
            <div>
              <p className="eyebrow">Featured plates</p>
              <h2>See what is cooking in Karachi.</h2>
            </div>
            <span className="chip ghost">Visual preview</span>
          </div>
          <div className="food-grid">
            {featuredPlates.map((plate) => (
              <article className="food-card" key={plate.name}>
                <div className="food-img" role="img" aria-label={plate.name}>
                  <img src={plate.image} alt={plate.name} loading="lazy" />
                </div>
                <div className="food-body">
                  <p className="menu-name">{plate.name}</p>
                  <p className="menu-detail">{plate.detail}</p>
                  <span className="chip ghost">{plate.restaurant}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section coming" id="notify">
          <div className="coming-inner">
            <div>
              <p className="eyebrow">Coming soon</p>
              <h2>Be first to access opening week tables.</h2>
              <p className="muted">
                Drop your email for early access. We announce new rooms weekly — no spam, just
                seatings.
              </p>
            </div>
            <form className="notify" onSubmit={handleJoin}>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button className="pill primary" type="submit">
                Join the list
              </button>
              {submitted && <span className="micro success">Added — see you soon.</span>}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span className="mark">now.</span>
        <div className="footer-links">
          <a href="#hero">Top</a>
          <a href="#restaurants">Rooms</a>
          <a href="#notify">Get updates</a>
        </div>
      </footer>
    </div>
  )
}

export default App
