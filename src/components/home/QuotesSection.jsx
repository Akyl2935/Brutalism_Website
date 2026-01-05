import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { artists } from '../../data/artists'
import './QuotesSection.css'

const quotesData = artists
  .filter(a => a.quote)
  .map(a => ({
    quote: a.quote,
    artist: a.name,
    slug: a.slug,
    era: a.era
  }))

function QuotesSection() {
  const [activeQuote, setActiveQuote] = useState(0)

  // Auto-rotate quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuote(prev => (prev + 1) % quotesData.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const currentQuote = quotesData[activeQuote]

  return (
    <section className="quotes-section">
      <div className="quotes-container">
        <h2 className="quotes-title">VOICES OF HIP-HOP_</h2>

        <div className="quote-display">
          <blockquote className="quote-text">
            "{currentQuote.quote}"
          </blockquote>
          <Link to={`/artist/${currentQuote.slug}`} className="quote-author">
            — {currentQuote.artist}
          </Link>
        </div>

        <div className="quotes-nav">
          {quotesData.map((q, index) => (
            <button
              key={q.slug}
              className={`quote-nav-item ${index === activeQuote ? 'active' : ''}`}
              onClick={() => setActiveQuote(index)}
              title={q.artist}
            >
              <span className="quote-nav-initials">
                {q.artist.split(' ').map(n => n[0]).join('')}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default QuotesSection
