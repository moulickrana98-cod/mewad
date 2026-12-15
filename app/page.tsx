import Header from "@/components/Header";
import MenuSection from "@/components/MenuSection";
import { BagIcon, ClockIcon, PhoneIcon, PinIcon, StarIcon, WalletIcon } from "@/components/Icons";
import { directionsHref, mapEmbedSrc, reviews, site } from "@/lib/site";

const a = site.address;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FastFoodRestaurant",
  name: site.name,
  url: site.url,
  telephone: "+91-76006-27775",
  priceRange: "₹1-200",
  servesCuisine: ["Street Food", "Indian", "Fast Food", "Pizza", "Sandwich"],
  address: {
    "@type": "PostalAddress",
    streetAddress: `${a.line1}, ${a.line2}`,
    addressLocality: `${a.area}, ${a.city}`,
    addressRegion: a.state,
    postalCode: a.pin,
    addressCountry: "IN",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: site.rating, reviewCount: site.reviewCount },
  hasMenu: `${site.url}/#menu`,
  acceptsReservations: false,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Navrangpura · Ahmedabad</p>
              <h1>
                The butter dabeli <span className="hl">Ahmedabad</span> grew up on.
              </h1>
              <p className="lead">
                Dabeli, vadapav, hot dogs, pizzas, sandwiches and more, made fresh with our signature chutneys.
                Same taste, every visit.
              </p>
              <div className="hero-cta">
                <a href={site.links.swiggy} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <BagIcon /> Order online
                </a>
                <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <PinIcon /> Get directions
                </a>
              </div>
              <ul className="hero-stats">
                <li>
                  <StarIcon className="star" />
                  <span><strong>{site.rating}</strong> on Google</span>
                  <small>{site.reviewCount.toLocaleString("en-IN")} reviews</small>
                </li>
                <li>
                  <WalletIcon />
                  <span><strong>₹1–200</strong></span>
                  <small>per person</small>
                </li>
                <li>
                  <ClockIcon />
                  <span><strong>{site.opensAt}</strong></span>
                  <small>opening time</small>
                </li>
              </ul>
            </div>

            <div className="hero-art" aria-hidden>
              <div className="plate">
                <div className="dabeli">
                  <div className="bun top" />
                  <div className="filling">
                    <i /><i /><i /><i /><i /><i />
                  </div>
                  <div className="bun bottom" />
                </div>
                <span className="gu">{site.nameGu}</span>
              </div>
              <div className="sticker s1">Butter<br />Dabeli</div>
              <div className="sticker s2">Fresh on<br />the tawa</div>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k}>
                Butter Dabeli ✦ Vadapav ✦ Cheese Hot Dog ✦ Peri Peri Fries ✦ Margherita Pizza ✦ Chocolate Sandwich ✦ Mexican Nachos ✦ Mayonnaise Puff ✦{" "}
              </span>
            ))}
          </div>
        </div>

        {/* MENU */}
        <section id="menu" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Our menu</p>
              <h2>Something for every craving</h2>
              <p>From our famous dabeli to cheesy pizzas and sweet chocolate sandwiches.</p>
            </div>
            <MenuSection />
            <p className="menu-foot">
              Prices and availability may vary. Call us at{" "}
              <a href={site.phoneHref}>{site.phoneDisplay}</a> for today&apos;s menu.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section about">
          <div className="container about-grid">
            <div>
              <p className="eyebrow">Our story</p>
              <h2>A Commerce Six Road favourite</h2>
              <p>
                For years, students, office-goers and families have stopped at Mewad Dabeli &amp; Snacks for a quick,
                tasty bite that doesn&apos;t empty the wallet. Our butter dabeli is toasted fresh on the tawa, packed
                with our own masala and topped with crunchy sev, just like it always has been.
              </p>
              <p>
                Come by for a 15-minute snack or stay a while with friends. We&apos;re busiest in the evenings, so
                drop in early or order online.
              </p>
            </div>
            <ul className="features">
              <li><strong>Signature chutneys</strong><span>Made in-house for that authentic taste.</span></li>
              <li><strong>Pocket-friendly</strong><span>Full snack for ₹1–200 per person.</span></li>
              <li><strong>Fresh &amp; fast</strong><span>Made to order in minutes.</span></li>
              <li><strong>Dine in, take away, delivery</strong><span>Outdoor seating and vegan options.</span></li>
            </ul>
          </div>
        </section>

        {/* REVIEWS */}
        <section id="reviews" className="section">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Reviews</p>
              <h2>Loved by {site.reviewCount.toLocaleString("en-IN")}+ customers</h2>
              <p className="rating-line">
                <span className="stars" aria-label={`${site.rating} out of 5`}>
                  {[0, 1, 2, 3, 4].map((i) => <StarIcon key={i} className={i < 4 ? "star" : "star half"} />)}
                </span>
                <strong>{site.rating}</strong> average on Google
              </p>
            </div>
            <div className="review-grid">
              {reviews.map((r) => (
                <figure key={r.quote} className="review">
                  <blockquote>&ldquo;{r.quote}&rdquo;</blockquote>
                  <figcaption>— {r.source}</figcaption>
                </figure>
              ))}
            </div>
            <div className="center">
              <a href={site.links.googleReviews} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                Read all reviews on Google
              </a>
            </div>
          </div>
        </section>

        {/* ORDER */}
        <section className="order">
          <div className="container order-inner">
            <div>
              <h2>Hungry? We deliver.</h2>
              <p>Order your favourites on Swiggy or Zomato, or call ahead for pickup.</p>
            </div>
            <div className="order-btns">
              <a href={site.links.swiggy} target="_blank" rel="noopener noreferrer" className="btn btn-light">Swiggy</a>
              <a href={site.links.zomato} target="_blank" rel="noopener noreferrer" className="btn btn-light">Zomato</a>
              <a href={site.phoneHref} className="btn btn-outline-light"><PhoneIcon /> Call for pickup</a>
            </div>
          </div>
        </section>

        {/* VISIT */}
        <section id="visit" className="section">
          <div className="container visit-grid">
            <div className="visit-info">
              <p className="eyebrow">Visit us</p>
              <h2>Find us in Navrangpura</h2>
              <ul className="info-list">
                <li>
                  <PinIcon />
                  <div>
                    <strong>Address</strong>
                    <address>
                      {a.line1},<br />{a.line2},<br />{a.area}, {a.city}, {a.state} {a.pin}
                    </address>
                  </div>
                </li>
                <li>
                  <ClockIcon />
                  <div>
                    <strong>Hours</strong>
                    <span>Opens {site.opensAt} · {site.busyHint}</span>
                  </div>
                </li>
                <li>
                  <PhoneIcon />
                  <div>
                    <strong>Phone</strong>
                    <a href={site.phoneHref}>{site.phoneDisplay}</a>
                  </div>
                </li>
              </ul>
              <div className="chips">
                {site.amenities.map((m) => <span key={m} className="chip">{m}</span>)}
              </div>
              <a href={directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <PinIcon /> Get directions
              </a>
            </div>
            <div className="map">
              <iframe
                title="Map to Mewad Dabeli & Snacks"
                src={mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <p className="footer-brand">{site.name}</p>
            <p>{a.line1}, {a.area}, {a.city} {a.pin}</p>
          </div>
          <div className="footer-links">
            <a href="#menu">Menu</a>
            <a href="#visit">Visit</a>
            <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </div>
          <p className="copy">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </footer>

      {/* Mobile action bar */}
      <nav className="mobile-bar" aria-label="Quick actions">
        <a href={site.phoneHref}><PhoneIcon /> Call</a>
        <a href={directionsHref} target="_blank" rel="noopener noreferrer"><PinIcon /> Directions</a>
        <a href={site.links.swiggy} target="_blank" rel="noopener noreferrer" className="primary"><BagIcon /> Order</a>
      </nav>
    </>
  );
}
