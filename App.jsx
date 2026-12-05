import { useMemo, useState } from 'react'

const stays = [
  {
    name: 'The Leela Palace',
    city: 'Udaipur, Rajasthan',
    category: 'City',
    price: '18,500',
    rating: '4.98',
    reviews: 128,
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=85',
    badge: 'Guest favourite',
  },
  {
    name: 'Aahana Resort',
    city: 'Rishikesh, Uttarakhand',
    category: 'Mountain',
    price: '9,200',
    rating: '4.93',
    reviews: 96,
    image:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=85',
    badge: 'Rare find',
  },
  {
    name: 'Coconut Lagoon',
    city: 'Kumarakom, Kerala',
    category: 'Beach',
    price: '12,800',
    rating: '4.96',
    reviews: 84,
    image:
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=85',
    badge: 'Loved by guests',
  },
  {
    name: 'The Oberoi Vanyavilas',
    city: 'Ranthambore, Rajasthan',
    category: 'Countryside',
    price: '26,000',
    rating: '4.99',
    reviews: 73,
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=85',
    badge: 'Exceptional stay',
  },
]

const categories = ['All stays', 'Beach', 'Mountain', 'City', 'Countryside']

function Icon({ name, size = 20, ...props }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18" /></>,
    guests: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
  }

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[name]}
    </svg>
  )
}

function App() {
  const [destination, setDestination] = useState('')
  const [activeSearch, setActiveSearch] = useState('')
  const [category, setCategory] = useState('All stays')
  const [guests, setGuests] = useState('2 guests')
  const [favorites, setFavorites] = useState([])
  const [toast, setToast] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [subscribed, setSubscribed] = useState(false)

  const visibleStays = useMemo(() => {
    const term = activeSearch.trim().toLowerCase()
    return stays.filter((stay) => {
      const matchesCategory =
        category === 'All stays' || stay.category === category
      const matchesSearch =
        !term || `${stay.name} ${stay.city} ${stay.category}`.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [activeSearch, category])

  const showToast = (message) => {
    setToast(message)
    window.setTimeout(() => setToast(''), 3200)
  }

  const submitSearch = (event) => {
    event.preventDefault()
    setActiveSearch(destination)
    document.getElementById('stays')?.scrollIntoView({ behavior: 'smooth' })
  }

  const chooseDestination = (place) => {
    setDestination(place)
    setActiveSearch(place)
    setCategory('All stays')
    document.getElementById('stays')?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleFavorite = (stayName) => {
    setFavorites((current) =>
      current.includes(stayName)
        ? current.filter((name) => name !== stayName)
        : [...current, stayName],
    )
  }

  const navLinks = (
    <>
      <a href="#stays" onClick={() => setMenuOpen(false)}>Find a stay</a>
      <a href="#destinations" onClick={() => setMenuOpen(false)}>Destinations</a>
      <a href="#about" onClick={() => setMenuOpen(false)}>Our story</a>
    </>
  )

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#" aria-label="StayIndia home">
          <span className="brand-mark">s</span>
          <span>stay<span className="brand-accent">india</span></span>
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navLinks}
        </nav>
        <div className="header-actions">
          <a className="host-link" href="#about">List your property</a>
          <a className="account-button" href="#newsletter">Sign in <span>↗</span></a>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <span className="eyebrow hero-eyebrow"><span /> STAYS THAT FEEL LIKE INDIA</span>
          <h1 id="hero-title">Find your place<br />in <em>the extraordinary.</em></h1>
          <p>From slow mornings in the hills to sunset by the sea,<br className="desktop-break" /> find a stay that feels like it was made for you.</p>
          <a className="hero-link" href="#stays">Explore stays <Icon name="arrow" size={17} /></a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          <span>01 — 04</span>
          <span className="note-caption">A little more<br />wonder, every day.</span>
        </div>
        <form className="search-panel" onSubmit={submitSearch}>
          <label className="search-field destination-field">
            <Icon name="pin" />
            <span className="field-copy">
              <span className="field-label">Where to?</span>
              <input
                aria-label="Destination"
                placeholder="Explore destinations"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
              />
            </span>
          </label>
          <label className="search-field date-field">
            <Icon name="calendar" />
            <span className="field-copy">
              <span className="field-label">Check in</span>
              <input aria-label="Check-in date" type="date" />
            </span>
          </label>
          <label className="search-field date-field">
            <Icon name="calendar" />
            <span className="field-copy">
              <span className="field-label">Check out</span>
              <input aria-label="Check-out date" type="date" />
            </span>
          </label>
          <label className="search-field guest-field">
            <Icon name="guests" />
            <span className="field-copy">
              <span className="field-label">Who’s coming?</span>
              <select aria-label="Number of guests" value={guests} onChange={(event) => setGuests(event.target.value)}>
                <option>1 guest</option>
                <option>2 guests</option>
                <option>3 guests</option>
                <option>4+ guests</option>
              </select>
            </span>
          </label>
          <button className="search-button" type="submit"><Icon name="search" size={19} /><span>Search</span></button>
        </form>
        <div className="hero-bottom">
          <span>CURATED WITH CARE, ROOTED IN PLACE</span>
          <span>SCROLL TO DISCOVER <span className="scroll-mark">↓</span></span>
        </div>
      </section>

      <section className="destinations section-wrap" id="destinations">
        <div className="section-heading destination-heading">
          <div>
            <span className="eyebrow">A COUNTRY OF MANY WORLDS</span>
            <h2>Where will <em>you wander?</em></h2>
          </div>
          <p>Every corner has a story.<br />Start yours somewhere new.</p>
        </div>
        <div className="destination-grid">
          {[
            { name: 'The mountains', place: 'Himachal & Uttarakhand', image: 'photo-1464822759023-fed622ff2c3b' },
            { name: 'The coast', place: 'Goa & Kerala', image: 'photo-1519046904884-53103b34b206' },
            { name: 'The old cities', place: 'Rajasthan & beyond', image: 'photo-1477587458883-47145ed94245' },
          ].map((item) => (
            <button
              className="destination-card"
              key={item.name}
              type="button"
              onClick={() => chooseDestination(item.name === 'The mountains' ? 'Uttarakhand' : item.name === 'The coast' ? 'Kerala' : 'Rajasthan')}
              style={{ backgroundImage: `linear-gradient(180deg, transparent 38%, rgba(12, 21, 17, .72) 100%), url(https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1000&q=85)` }}
            >
              <span className="destination-label">{item.place}</span>
              <span className="destination-name">{item.name}<span className="destination-arrow">↗</span></span>
            </button>
          ))}
        </div>
      </section>

      <section className="stays-section section-wrap" id="stays">
        <div className="section-heading stays-heading">
          <div>
            <span className="eyebrow">GOOD PLACES, GOOD PEOPLE</span>
            <h2>Stays worth <em>the journey.</em></h2>
          </div>
          <a className="text-link" href="#newsletter">Discover all stays <Icon name="arrow" size={16} /></a>
        </div>
        <div className="filter-row" role="tablist" aria-label="Filter stays by setting">
          {categories.map((item) => (
            <button
              className={category === item ? 'filter-chip active' : 'filter-chip'}
              type="button"
              role="tab"
              aria-selected={category === item}
              key={item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
          {activeSearch && (
            <button
              className="clear-search"
              type="button"
              onClick={() => { setDestination(''); setActiveSearch('') }}
            >
              Results for “{activeSearch}” <Icon name="close" size={14} />
            </button>
          )}
        </div>
        {visibleStays.length > 0 ? (
          <div className="stay-grid">
            {visibleStays.map((stay) => (
              <article className="stay-card" key={stay.name}>
                <div className="stay-photo-wrap">
                  <img className="stay-photo" src={stay.image} alt={`${stay.name}, ${stay.city}`} />
                  <span className="stay-badge">{stay.badge}</span>
                  <button
                    className={favorites.includes(stay.name) ? 'favorite-button is-favorite' : 'favorite-button'}
                    type="button"
                    aria-label={favorites.includes(stay.name) ? `Remove ${stay.name} from saved stays` : `Save ${stay.name}`}
                    aria-pressed={favorites.includes(stay.name)}
                    onClick={() => toggleFavorite(stay.name)}
                  >
                    <Icon name="heart" size={19} />
                  </button>
                </div>
                <div className="stay-info">
                  <div className="stay-title-row">
                    <h3>{stay.name}</h3>
                    <span className="rating"><Icon name="star" size={14} /> {stay.rating}</span>
                  </div>
                  <p className="stay-location">{stay.city}</p>
                  <div className="stay-bottom-row">
                    <p><strong>₹{stay.price}</strong> <span>/ night</span></p>
                    <button className="book-link" type="button" onClick={() => showToast(`Enquiry started for ${stay.name}`)}>View stay <span>↗</span></button>
                  </div>
                  <p className="review-count">{stay.reviews} thoughtful reviews</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-results">
            <span className="empty-mark">⌕</span>
            <h3>No stays found just yet.</h3>
            <p>Try a different destination or clear your search to see all our stays.</p>
            <button className="outline-button" type="button" onClick={() => { setDestination(''); setActiveSearch(''); setCategory('All stays') }}>Show all stays</button>
          </div>
        )}
      </section>

      <section className="quote-section" id="about">
        <div className="quote-image" />
        <div className="quote-copy">
          <span className="eyebrow">THE STAYINDIA PROMISE</span>
          <span className="quote-mark">“</span>
          <blockquote>Travel isn’t just about where you go. It’s about how a place makes you feel.</blockquote>
          <p>Small, soulful stays. Handpicked by people who know and love these places.</p>
          <a className="quote-link" href="#destinations">A little about us <Icon name="arrow" size={16} /></a>
        </div>
      </section>

      <footer className="footer" id="newsletter">
        <div className="footer-top">
          <div className="footer-intro">
            <a className="brand footer-brand" href="#" aria-label="StayIndia home">
              <span className="brand-mark">s</span>
              <span>stay<span className="brand-accent">india</span></span>
            </a>
            <p>Find the stays that stay<br />with you.</p>
          </div>
          <div className="newsletter">
            <span className="eyebrow">LET GOOD THINGS FIND YOU</span>
            <h2>A little inspiration,<br /><em>straight to your inbox.</em></h2>
            <form onSubmit={(event) => { event.preventDefault(); setSubscribed(true) }}>
              <label className="sr-only" htmlFor="newsletter-email">Your email address</label>
              <input id="newsletter-email" type="email" placeholder="Your email address" required />
              <button type="submit" aria-label="Subscribe to newsletter"><Icon name="arrow" size={18} /></button>
            </form>
            {subscribed && <p className="subscribe-message" role="status">You’re on the list. Look out for a little inspiration soon.</p>}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 StayIndia. Made for the curious.</span>
          <span>Made with care, in India <span className="footer-heart">♥</span></span>
          <div><a href="#about">Privacy</a><a href="#about">Terms</a><a href="#about">Instagram ↗</a></div>
        </div>
      </footer>

      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  )
}

export default App
