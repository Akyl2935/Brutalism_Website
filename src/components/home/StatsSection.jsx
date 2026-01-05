import './StatsSection.css'

const stats = [
  { value: '50+', label: 'Years of Culture', description: 'Since 1973 in the Bronx' },
  { value: '$12B', label: 'Industry Value', description: 'Annual revenue globally' },
  { value: '37%', label: 'Of All Streams', description: 'Most streamed genre' },
  { value: '500M+', label: 'Daily Listeners', description: 'Worldwide audience' },
]

const achievements = [
  { year: '1979', event: '"Rapper\'s Delight" becomes first hip-hop Top 40 hit' },
  { year: '1986', event: 'Run-DMC first hip-hop act on cover of Rolling Stone' },
  { year: '1999', event: 'Hip-hop becomes #1 selling genre in the US' },
  { year: '2018', event: 'Kendrick Lamar wins Pulitzer Prize for Music' },
  { year: '2023', event: 'Hip-hop celebrates 50th anniversary' },
]

function StatsSection() {
  return (
    <section className="stats-section-home">
      <div className="stats-section-container">
        <div className="stats-section-header">
          <h2 className="stats-section-title">BY THE NUMBERS_</h2>
          <p className="stats-section-subtitle">
            Hip-hop's cultural and commercial dominance
          </p>
        </div>

        <div className="big-stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="big-stat">
              <span className="big-stat-value">{stat.value}</span>
              <span className="big-stat-label">{stat.label}</span>
              <span className="big-stat-desc">{stat.description}</span>
            </div>
          ))}
        </div>

        <div className="achievements-section">
          <h3 className="achievements-title">MILESTONES</h3>
          <div className="achievements-list">
            {achievements.map((item, index) => (
              <div key={index} className="achievement-item">
                <span className="achievement-year">{item.year}</span>
                <span className="achievement-event">{item.event}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default StatsSection
