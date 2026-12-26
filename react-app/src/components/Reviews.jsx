import { useEffect, useMemo, useState } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { displayDate, readData, readMember, saveData } from '../data/observatory'

function Stars({ value, interactive = false, onChange }) {
  return <div className={`star-rating ${interactive ? 'interactive' : ''}`} role={interactive ? 'radiogroup' : 'img'} aria-label={interactive ? 'Choose a rating from 1 to 5 stars' : `${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((star) => interactive ? <button key={star} type="button" role="radio" aria-checked={value === star} aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`} className={star <= value ? 'selected' : ''} onClick={() => onChange(star)}>★</button> : <span key={star} className={star <= value ? 'selected' : ''}>★</span>)}
  </div>
}

export default function Reviews() {
  const [member, setMember] = useState(null)
  const [ratings, setRatings] = useState([])
  const [stars, setStars] = useState(0)
  const [comment, setComment] = useState('')
  const [feedback, setFeedback] = useState(null)

  function refresh() {
    const user = readMember()
    const data = readData()
    setMember(user)
    setRatings(Array.isArray(data.ratings) ? data.ratings : [])
    const existing = user && data.ratings.find((rating) => rating.userId === user.id)
    if (existing) { setStars(Number(existing.stars)); setComment(existing.comment || '') }
  }
  useEffect(() => { refresh() }, [])

  const average = useMemo(() => ratings.length ? (ratings.reduce((sum, item) => sum + Number(item.stars || 0), 0) / ratings.length).toFixed(1) : null, [ratings])

  function submit(event) {
    event.preventDefault()
    if (!member) return setFeedback({ type: 'warning', text: 'Please sign in with a member account on the main Observatory website before leaving a review.' })
    if (!stars) return setFeedback({ type: 'danger', text: 'Please choose a star rating.' })
    if (comment.trim().length < 10) return setFeedback({ type: 'danger', text: 'Please write at least 10 characters about your experience.' })
    const data = readData()
    const current = Array.isArray(data.ratings) ? data.ratings : []
    const existingIndex = current.findIndex((item) => item.userId === member.id)
    const rating = { id: existingIndex >= 0 ? current[existingIndex].id : `RATING-${Date.now()}`, userId: member.id, userName: `${member.firstName || member.name || 'Observatory'} ${member.lastName ? `${member.lastName.charAt(0)}.` : ''}`.trim(), stars, comment: comment.trim(), created: new Date().toISOString() }
    if (existingIndex >= 0) current[existingIndex] = rating
    else current.unshift(rating)
    data.ratings = current
    saveData(data)
    setFeedback({ type: 'success', text: 'Thank you! Your review has been saved.' })
    refresh()
  }

  return <section className="reviews-section" aria-labelledby="reviews-title">
    <div className="reviews-intro"><span className="eyebrow-small">AOK / MEMBER FEEDBACK</span><h2 id="reviews-title">Your experience<br/><em>matters.</em></h2><p>Have you visited the Observatory? Share your experience and help us make every visit better.</p><div className="review-stat"><strong>{average || '—'}</strong><span><span className="stat-stars">★★★★★</span><small>{ratings.length ? `${ratings.length} ${ratings.length === 1 ? 'community review' : 'community reviews'}` : 'No ratings yet'}</small></span></div></div>
    <div className="review-content">
      <div className="rating-panel">
        {member ? <Form onSubmit={submit}><span className="eyebrow-small">RATE YOUR VISIT</span><h3>{ratings.some((item) => item.userId === member.id) ? 'Update your review' : 'How was your visit?'}</h3><Stars value={stars} interactive onChange={setStars}/><p className="rating-hint">{stars ? `${stars} out of 5 stars selected` : 'Select a rating from 1 to 5'}</p><Form.Label htmlFor="review-comment">Tell us about your experience</Form.Label><Form.Control id="review-comment" as="textarea" rows={4} maxLength={2000} value={comment} onChange={(event) => setComment(event.target.value)} placeholder="What did you enjoy? What could we improve?"/><Button type="submit" className="submit-button mt-3">Submit review <span>↗</span></Button></Form> : <div className="member-prompt"><span className="prompt-icon">✳</span><span className="eyebrow-small">MEMBER FEEDBACK</span><h3>Your perspective belongs here.</h3><p>Reviews are reserved for Observatory members. Sign in to your account on the main website to rate your visit and leave a comment.</p><a className="outline-link" href="../pages/login.html">Sign in to your account ↗</a></div>}
        {feedback && <Alert className="mt-3 mb-0" variant={feedback.type} dismissible onClose={() => setFeedback(null)}>{feedback.text}</Alert>}
      </div>
      <div className="review-list-wrap"><div className="review-list-heading"><div><span className="eyebrow-small">COMMUNITY VOICES</span><h3>Visitor reviews</h3></div><span className="review-count">{ratings.length} {ratings.length === 1 ? 'REVIEW' : 'REVIEWS'}</span></div>
        {ratings.length ? <div className="review-list">{[...ratings].sort((a, b) => String(b.created || '').localeCompare(String(a.created || ''))).map((item) => <article className="review-item" key={item.id || `${item.userId}-${item.created}`}><div className="review-item-top"><div className="review-avatar">{(item.userName || 'A').charAt(0).toUpperCase()}</div><div className="review-author"><strong>{item.userName || 'Observatory member'}</strong><small>{displayDate(item.created)}</small></div><Stars value={Number(item.stars)}/></div><p>{item.comment}</p></article>)}</div> : <div className="empty-reviews"><span>✳</span><p>No reviews yet. Be the first member to share an Observatory experience.</p></div>}
      </div>
    </div>
  </section>
}
