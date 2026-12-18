import { useState } from 'react'

const instagram = 'https://www.instagram.com/star.childstudio/'

const designs = [
  { image: 'cherry-chrome.jpg', name: 'Cherry on top', detail: 'Chrome & a little sparkle', alt: 'Almond nails with chrome accents and red rhinestone cherries', post: 'DZidmdHGBSz' },
  { image: 'dot-cake.jpg', name: 'Something sweet', detail: 'A pop of playful color', alt: 'Colorful nail art inspired by the dot cake trend', post: 'DgGcCaVMepL' },
  { image: 'blinding-lights.jpg', name: 'Blinding lights', detail: 'A little holiday magic', alt: 'Starchild Studio festive Blinding Lights press-on nail sets', post: 'DgfTbfWpS6h' },
  { image: 'extra-sparkle.jpg', name: 'Extra sparkle', detail: 'Never too much of a good thing', alt: 'White almond nail art embellished with sparkling jewels', post: 'Da8E5TSDjKE' },
  { image: 'little-fish.jpg', name: 'Gone fishing', detail: 'Tiny details, big personality', alt: 'Short almond nail art with hand-painted colorful fish', post: 'DbEFBVulW5l' },
  { image: 'blueberry-hill.jpg', name: 'Blueberry hill', detail: 'Chrome, color & geometric details', alt: 'Blue and green chrome almond nail art with geometric details', post: 'DgxdG4FJZQZ' },
]

const sets = [
  {
    image: 'blinding-lights.jpg',
    name: 'Blinding Lights',
    description: 'Festive Christmas press-ons, ready to ship. Each set comes with an instruction card, sticky tabs, glue, and prep tools.',
    alt: 'Blinding Lights Christmas press-on nail sets',
    price: 15,
    options: [
      { label: 'XS Almond', available: false },
      { label: 'S Almond', available: true },
      { label: 'XS Coffin', available: true },
      { label: 'S Coffin', available: false },
    ],
    post: 'DgfTbfWpS6h',
  },
]

function Arrow() {
  return (
    <svg className="icon-arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  )
}

function Play() {
  return <svg className="icon-small" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4.5 2.8v10.4L13 8z" /></svg>
}

function Pause() {
  return <svg className="icon-small" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 2.8h2.7v10.4H4zM9.3 2.8H12v10.4H9.3z" /></svg>
}

function Clock() {
  return (
    <svg className="icon-clock" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="8" cy="8" r="6.3" /><path d="M8 4.6V8l2.3 1.4" />
    </svg>
  )
}

function Star({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="m24 3 6.3 13.1 14.5 2.1-10.5 10.2 2.5 14.4L24 36l-12.8 6.8 2.5-14.4L3.2 18.2l14.5-2.1L24 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function CurrentSets() {
  return (
    <section className="sets-section" id="sets" aria-labelledby="sets-heading">
      <div className="wrap">
        <div className="sets-intro">
          <p className="eyebrow">Ready to ship</p>
          <h2 id="sets-heading">Current <em>sets</em></h2>
        </div>
        <div className="sets-list">
          {sets.map((set) => (
            <article className="set-card" key={set.name}>
              <img src={`${import.meta.env.BASE_URL}images/${set.image}`} alt={set.alt} width="1000" height="1778" loading="lazy" />
              <div className="set-details">
                <h3>{set.name}</h3>
                <p className="set-price">${set.price} each</p>
                <p>{set.description}</p>
                <ul className="set-options" aria-label={`${set.name} sizes`}>
                  {set.options.map((option) => (
                    <li className={option.available ? '' : 'is-sold-out'} key={option.label}>
                      {option.label}{!option.available && <span> · Sold out</span>}
                    </li>
                  ))}
                </ul>
                <a className="button button-dark" href={`${instagram}p/${set.post}/`} target="_blank" rel="noreferrer">DM to order <Arrow /></a>
                <p className="fine-print">Shipped anywhere in New England.</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Gallery() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="gallery-section" id="designs" aria-labelledby="gallery-heading">
      <div className="gallery-intro wrap">
        <div>
          <h1 id="gallery-heading">A little art.<br /><em>At your fingertips.</em></h1>
        </div>
        <div className="intro-aside">
          <Star className="intro-star" />
          <p>One-of-a-kind press-ons,<br />made for your kind of magic.</p>
        </div>
      </div>

      <div className={`gallery-window${paused ? ' is-paused' : ''}`}>
        <div className="gallery-track">
          {[0, 1].map((copy) => (
            <div className="gallery-group" key={copy} aria-hidden={copy === 1 ? true : undefined} inert={copy === 1 ? true : undefined}>
              {designs.map((design, index) => (
                <a className={`design-card card-${index}`} href={`${instagram}p/${design.post}/`} key={design.image} target="_blank" rel="noreferrer">
                  <div className="design-image">
                    <img src={`${import.meta.env.BASE_URL}images/${design.image}`} alt={copy === 0 ? design.alt : ''} width="600" height="750" />
                    <span className="photo-link" aria-hidden="true"><Arrow /></span>
                  </div>
                  <div className="design-caption">
                    <div><h2>{design.name}</h2><p>{design.detail}</p></div>
                    <span className="card-number" aria-hidden="true">0{index + 1}</span>
                  </div>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="gallery-bottom wrap">
        <a className="text-link" href={instagram} target="_blank" rel="noreferrer">More nail crushes on Instagram <Arrow /></a>
        <button className="motion-button" type="button" onClick={() => setPaused(!paused)} aria-pressed={paused}>
          {paused ? <Play /> : <Pause />} {paused ? 'Play gallery' : 'Pause gallery'}
        </button>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner wrap">
          <a className="brand" href="#" aria-label="Starchild Studio home">
            <img src={`${import.meta.env.BASE_URL}images/starchild-logo.png`} alt="Starchild Studio" width="408" height="408" />
          </a>
        </div>
        <div className="header-note">A little handmade. A little out of this world.</div>
      </header>

      <main id="main">
        <Gallery />

        <CurrentSets />

        <div className="ribbon" aria-label="Handmade press-on nails, inspired by you">
          <span>Handmade with love</span><Star /><span>Made to be you</span>
        </div>

        <section className="custom-section" id="customs" aria-labelledby="custom-heading">
          <div className="custom-layout wrap">
            <div className="custom-intro">
              <span className="availability"><span /> Customs are currently open</span>
              <h2 id="custom-heading">Your vision.<br /><em>Your next set.</em><Star /></h2>
              <p>Custom nail designs starting at <strong>$20.</strong><br />A little piece of you, right down to your fingertips.</p>
              <a className="button button-dark" href={instagram} target="_blank" rel="noreferrer">DM to dream up your set <Arrow /></a>
              <p className="fine-print">Our starting length & shape is short almond.</p>
            </div>
            <div className="request-details">
              <p className="eyebrow">Have something in mind?</p>
              <h3>Send a little inspiration.</h3>
              <p>In your request, please specify:</p>
              <ol className="request-list">
                <li><span>01</span><div><h4>Your length & shape</h4><p>Short and sweet or long and bold. Your call.</p></div></li>
                <li><span>02</span><div><h4>The art you're dreaming of</h4><p>Any specific art and which nail, if you have an idea.</p></div></li>
                <li><span>03</span><div><h4>Your inspiration photos or media</h4><p>A mood, a moment, a favorite album. Send it our way.</p></div></li>
              </ol>
              <p className="turnaround"><Clock /> Please allow 2–3 weeks for shipping and production.</p>
            </div>
          </div>
        </section>

        <section className="studio-section wrap" aria-labelledby="studio-heading">
          <p className="eyebrow">A note from the studio</p>
          <h2 id="studio-heading">Custom-made press-on nails<br />inspired by the <em>soundtrack of my life.</em></h2>
          <Star className="studio-star" />
          <div className="studio-links">
            <div>
              <h3>Your next nail era starts here.</h3>
              <p>Sets are released four times per year. See a set you love? Send us a DM on Instagram to order.</p>
              <a className="text-link" href={instagram} target="_blank" rel="noreferrer">DM to order <Arrow /></a>
            </div>
            <div>
              <h3>Come hang out with us.</h3>
              <p>Connect with us and vote on the next collections on our Instagram. A little inspiration is always on the feed.</p>
              <a className="text-link" href={instagram} target="_blank" rel="noreferrer">@star.childstudio <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner wrap">
          <a className="footer-brand" href="#" aria-label="Starchild Studio home">Starchild Studio <Star /></a>
          <p>Little works of art. Made just for you.</p>
          <nav aria-label="Footer"><a href={instagram} target="_blank" rel="noreferrer">Instagram <Arrow /></a></nav>
        </div>
        <div className="footer-bottom wrap"><span>© {new Date().getFullYear()} Starchild Studio</span><span>Made with love & a little stardust.</span></div>
      </footer>
    </>
  )
}
