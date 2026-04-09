import './App.css'
import { useMemo, useState } from 'react'
import { resumeData } from './resumeData'

type Track = 'tax' | 'technical'

const SECTION_ORDER: Record<Track, string[]> = {
  tax: ['experience', 'education', 'projects', 'certifications', 'learning', 'activities', 'awards', 'interests'],
  technical: ['projects', 'experience', 'education', 'certifications', 'learning', 'activities', 'awards', 'interests'],
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`chevron ${open ? 'chevron--open' : ''}`}
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function App() {
  const [activeTags, setActiveTags] = useState<string[]>([])
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState<Track>('tax')
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(['exp:Ernst & Young, LLP::Tax Intern, DSG']),
  )
  const [embedModal, setEmbedModal] = useState<{ title: string; url: string } | null>(null)
  const [filterOpen, setFilterOpen] = useState(false)

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const isOpen = (id: string) => expanded.has(id)

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    for (const entry of resumeData.experience)
      for (const role of entry.roles)
        for (const bullet of role.bullets)
          for (const tag of bullet.tags ?? []) tags.add(tag)
    return Array.from(tags).sort((a, b) => a.localeCompare(b))
  }, [])

  const filteredExperience = useMemo(() => {
    const q = query.trim().toLowerCase()
    return resumeData.experience
      .map((entry) => ({
        ...entry,
        roles: entry.roles
          .map((role) => ({
            ...role,
            bullets: role.bullets.filter((b) => {
              const matchesQuery =
                q.length === 0 ||
                b.text.toLowerCase().includes(q) ||
                role.title.toLowerCase().includes(q) ||
                entry.company.toLowerCase().includes(q)
              const matchesTags =
                activeTags.length === 0 ||
                activeTags.every((t) => (b.tags ?? []).includes(t))
              return matchesQuery && matchesTags
            }),
          }))
          .filter((role) => role.bullets.length > 0 || activeTags.length === 0),
      }))
      .filter((entry) => entry.roles.length > 0 || activeTags.length === 0)
  }, [activeTags, query])

  const toggleTag = (tag: string) =>
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    )

  const jumpTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  // ── Section renderers ────────────────────────────────────────────

  const sections: Record<string, React.ReactNode> = {

    experience: (
      <section id="experience" className="section" key="experience">
        <div className="section-label">Experience</div>
        <div className="exp-entries">
          {filteredExperience.map((entry) => (
            <div key={entry.company} className="exp-entry">
              <div className="exp-entry__company">{entry.company}</div>
              <div className="exp-entry__location">{entry.location}</div>
              <div className="roles">
                {entry.roles.map((role) => {
                  const key = `exp:${entry.company}::${role.title}`
                  const open = isOpen(key)
                  return (
                    <div key={key} className="role">
                      <button
                        className="role__trigger"
                        onClick={() => toggle(key)}
                        aria-expanded={open}
                      >
                        <span className="role__title">{role.title}</span>
                        <span className="role__dates">{role.dates}</span>
                        <ChevronIcon open={open} />
                      </button>
                      <div className={`synopsis-wrap ${open ? 'synopsis-wrap--open' : ''}`}>
                        <div className="synopsis-inner">
                          <div className="synopsis-body synopsis-body--role">
                            {role.synopsis && (
                              <p className="synopsis-text">{role.synopsis}</p>
                            )}
                            {role.bullets.length > 0 && (
                              <ul className="bullets" style={{ marginTop: role.synopsis ? 14 : 0 }}>
                                {role.bullets.map((b, i) => (
                                  <li key={i}>
                                    <span className="bulletText">{b.text}</span>
                                    {(b.tags?.length ?? 0) > 0 && (
                                      <div className="miniTags">
                                        {b.tags!.map((t) => (
                                          <button
                                            key={t}
                                            className="miniTag"
                                            onClick={() => toggleTag(t)}
                                            title="Filter by this tag"
                                          >
                                            {t}
                                          </button>
                                        ))}
                                      </div>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    ),

    education: (
      <section id="education" className="section" key="education">
        <div className="section-label">Education</div>
        <div className="edu-entries">
          {resumeData.education.map((e) => {
            const key = `edu:${e.degree}`
            const open = isOpen(key)
            return (
              <div key={e.degree} className="edu-entry">
                <button
                  className="edu-entry__trigger"
                  onClick={() => toggle(key)}
                  aria-expanded={open}
                >
                  <div>
                    <div className="edu-entry__degree">{e.degree}</div>
                    <div className="edu-entry__school">
                      {e.school} — {e.location}
                    </div>
                  </div>
                  <div className="edu-entry__right">
                    <span className="edu-entry__dates">{e.dates}</span>
                    <ChevronIcon open={open} />
                  </div>
                </button>
                <div className={`synopsis-wrap ${open ? 'synopsis-wrap--open' : ''}`}>
                  <div className="synopsis-inner">
                    <div className="synopsis-body">
                      {e.synopsis && <p className="synopsis-text">{e.synopsis}</p>}
                      {e.details && (
                        <ul className="bullets" style={{ marginTop: e.synopsis ? 12 : 0 }}>
                          {e.details.map((d) => <li key={d}>{d}</li>)}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    ),

    projects: (
      <section id="projects" className="section" key="projects">
        <div className="section-label">Selected Projects</div>
        <div className="project-entries">
          {resumeData.projects.map((p) => {
            const key = `proj:${p.title}`
            const open = isOpen(key)
            return (
              <div key={p.title} className="project-entry">
                <div className="project-entry__header">
                  <button
                    className="project-entry__trigger"
                    onClick={() => toggle(key)}
                    aria-expanded={open}
                  >
                    <div className="project-entry__title">{p.title}</div>
                    <div className="project-entry__course">{p.course}</div>
                  </button>
                  <div className="project-entry__right">
                    {p.featuredMetric && (
                      <div className="featured-metric">
                        <div className="featured-metric__value">{p.featuredMetric.value}</div>
                        <div className="featured-metric__label">{p.featuredMetric.label}</div>
                      </div>
                    )}
                    {p.domain && <span className="domain-tag">{p.domain}</span>}
                    <div className="project-entry__actions">
                      {p.embedUrl && (
                        <button
                          className="btn btn--small"
                          onClick={() =>
                            setEmbedModal({ title: p.title, url: p.embedUrl! })
                          }
                        >
                          View file
                        </button>
                      )}
                      <ChevronIcon open={open} />
                    </div>
                  </div>
                </div>
                <div className={`synopsis-wrap ${open ? 'synopsis-wrap--open' : ''}`}>
                  <div className="synopsis-inner">
                    <div className="synopsis-body">
                      <p className="synopsis-text">{p.synopsis}</p>
                      <div className="miniTags" style={{ marginTop: 12 }}>
                        {p.tools.map((tool) => (
                          <span key={tool} className="miniTag miniTag--static">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    ),

    certifications: (
      <section id="certifications" className="section" key="certifications">
        <div className="section-label">Certifications &amp; Exams</div>
        <ul className="flat-list">
          {resumeData.certificationsAndExams.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </section>
    ),

    learning: (
      <section id="learning" className="section" key="learning">
        <div className="section-label">Currently Studying</div>
        <div className="learning-entries">
          {resumeData.learningNow.map((item) => {
            const key = `learn:${item.topic}`
            const open = isOpen(key)
            return (
              <div key={item.topic}>
                <button
                  className="learning-entry__trigger"
                  onClick={() => toggle(key)}
                  aria-expanded={open}
                >
                  <span className="learning-entry__title">{item.topic}</span>
                  <ChevronIcon open={open} />
                </button>
                <div className={`synopsis-wrap ${open ? 'synopsis-wrap--open' : ''}`}>
                  <div className="synopsis-inner">
                    <div className="synopsis-body">
                      <p className="synopsis-text">{item.about}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    ),

    activities: (
      <section id="activities" className="section" key="activities">
        <div className="section-label">Activities</div>
        <ul className="flat-list">
          {resumeData.activities.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
    ),

    awards: (
      <section id="awards" className="section" key="awards">
        <div className="section-label">Awards</div>
        <ul className="award-list">
          {resumeData.awards.map((a) => {
            const key = `award:${a.title}`
            const open = isOpen(key)
            const hasSynopsis = !!a.synopsis
            return (
              <li key={a.title} className="award-item">
                <button
                  className={`award-trigger ${hasSynopsis ? 'award-trigger--clickable' : ''}`}
                  onClick={() => hasSynopsis && toggle(key)}
                  aria-expanded={hasSynopsis ? open : undefined}
                >
                  <span className="award-title">{a.title}</span>
                  {hasSynopsis && <ChevronIcon open={open} />}
                </button>
                {hasSynopsis && (
                  <div className={`synopsis-wrap ${open ? 'synopsis-wrap--open' : ''}`}>
                    <div className="synopsis-inner">
                      <p className="synopsis-text synopsis-text--award">{a.synopsis}</p>
                    </div>
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </section>
    ),

    interests: (
      <section id="interests" className="section" key="interests">
        <div className="section-label">Research &amp; Career Interests</div>
        <ul className="flat-list">
          {resumeData.researchInterests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </section>
    ),
  }

  // ── Render ───────────────────────────────────────────────────────

  return (
    <div className="shell">

      {/* ── Masthead ── */}
      <header className="masthead">
        <h1 className="name">{resumeData.name}</h1>
        <div className="masthead__controls">
          <div className="track-toggle" role="group" aria-label="View track">
            <button
              className={`track-btn ${track === 'tax' ? 'track-btn--active' : ''}`}
              onClick={() => setTrack('tax')}
            >
              Tax
            </button>
            <button
              className={`track-btn ${track === 'technical' ? 'track-btn--active' : ''}`}
              onClick={() => setTrack('technical')}
            >
              Technical
            </button>
          </div>
          <button
            className={`btn ${filterOpen || activeTags.length > 0 || query ? 'btn--filter-active' : ''}`}
            onClick={() => setFilterOpen((v) => !v)}
          >
            Filter{activeTags.length > 0 || query ? ' ·' : ''}
          </button>
          <button className="btn" onClick={() => window.print()}>
            Print
          </button>
          <a className="btn" href="/resume.pdf" target="_blank">
            PDF
          </a>
        </div>
      </header>

      {/* ── Positioning statement ── */}
      <div className="statement-row">
        <p className="statement">{resumeData.positioningStatement}</p>
      </div>

      {/* ── Inline filter bar ── */}
      {filterOpen && (
        <div className="filter-bar">
          <input
            id="search"
            className="input filter-bar__input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="company, skill, keyword…"
            autoFocus
          />
          <div className="tagRow">
            {allTags.map((t) => (
              <button
                key={t}
                className={`tag ${activeTags.includes(t) ? 'tag--on' : ''}`}
                onClick={() => toggleTag(t)}
              >
                {t}
              </button>
            ))}
            {activeTags.length > 0 && (
              <button className="tag tag--clear" onClick={() => setActiveTags([])}>
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      {/* ── Body ── */}
      <div className="body">

        {/* Left: metadata */}
        <aside className="aside">

          <div>
            <div className="aside-block__label">Contact</div>
            <ul className="contact-list">
              <li>{resumeData.location}</li>
              <li>
                <a href={`mailto:${resumeData.contact.email}`}>
                  {resumeData.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${resumeData.contact.phone.replace(/[^\d+]/g, '')}`}>
                  {resumeData.contact.phone}
                </a>
              </li>
              {resumeData.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="aside-block__label">CPA Status</div>
            <ul className="contact-list">
              <li>Eligible May 2026</li>
              <li>REG 97 · TCP 95 · FAR Dec 2025</li>
            </ul>
          </div>

          <div>
            <div className="aside-block__label">Skills</div>
            <div className="aside-skills">
              {resumeData.skills.map((cat) => (
                <div key={cat.category}>
                  <div className="skill-category__name">{cat.category}</div>
                  <ul className="skill-category__items">
                    {cat.items.slice(0, 3).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="aside-block__label">Sections</div>
            <nav>
              {SECTION_ORDER[track].map((id) => (
                <button key={id} className="sidenav-item" onClick={() => jumpTo(id)}>
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              ))}
            </nav>
          </div>

        </aside>

        {/* Right: sections in track order */}
        <main className="main">
          {SECTION_ORDER[track].map((id) => sections[id])}
        </main>

      </div>

      <footer className="foot">
        Click any item to expand · click a tag to filter · toggle Tax / Technical to reorder
      </footer>

      {/* ── Spreadsheet modal ── */}
      {embedModal && (
        <div className="modal-backdrop" onClick={() => setEmbedModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal__header">
              <span className="modal__title">{embedModal.title}</span>
              <button
                className="modal__close"
                onClick={() => setEmbedModal(null)}
                aria-label="Close"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 3l10 10M13 3L3 13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            <iframe
              className="modal__frame"
              src={embedModal.url}
              title={embedModal.title}
              allowFullScreen
            />
          </div>
        </div>
      )}

    </div>
  )
}
