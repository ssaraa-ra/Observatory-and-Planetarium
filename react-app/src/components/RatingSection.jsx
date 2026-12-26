import { useEffect, useState } from 'react'
import { Button, Form, Row, Col } from 'react-bootstrap'
import StarRating from './StarRating'
import VisitorReviews from './VisitorReviews'
import './ratings.css'

const storageKey = 'aok.react.demoReview.v1'
function daysAgo(days) {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

const samples = [
  {
    userId: 'USR-003',
    created: daysAgo(2),
    userName: 'Elira G.',
    stars: 4,
    comment:
      'I enjoyed the hands-on approach and how approachable the astronomy topics were. It would be great to have even more observing sessions during the year.',
  },
  {
    userId: 'USR-002',
    created: daysAgo(5),
    userName: 'Arben B.',
    stars: 5,
    comment:
      'A lovely evening for anyone curious about the night sky. Seeing the Moon through the telescope was a highlight, and the explanations were clear without feeling rushed.',
  },
  {
    userId: 'USR-001',
    created: daysAgo(8),
    userName: 'Mira K.',
    stars: 5,
    comment:
      'The planetarium presentation made the scale of the solar system much easier to understand. The team was welcoming and took time to answer our questions.',
  },
]

function loadReview() {
  try {
    const item = JSON.parse(localStorage.getItem(storageKey))
    if (
      item?.userId === 'demo' &&
      Number.isInteger(item.stars) &&
      item.stars >= 1 &&
      item.stars <= 5 &&
      typeof item.comment === 'string' &&
      typeof item.userName === 'string' &&
      Number.isFinite(Date.parse(item.created))
    )
      return item
  } catch {
    return null
  }
  return null
}

export default function RatingSection() {
  const [review, setReview] = useState(loadReview)
  const [active, setActive] = useState(false)
  const [stars, setStars] = useState(0)
  const [comment, setComment] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    function sync(event) {
      if (event.key === storageKey || event.key === null) {
        setReview(loadReview())
        setActive(false)
        setMessage(
          'Reviews changed in another tab. Reopen the form to continue.',
        )
      }
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function openForm() {
    setStars(review?.stars ?? 0)
    setComment(review?.comment ?? '')
    setMessage('')
    setActive(true)
  }

  function submit(event) {
    event.preventDefault()
    if (!stars) return setMessage('Please choose a star rating.')
    if (comment.trim().length < 10)
      return setMessage('Please write at least 10 characters.')
    const next = {
      userId: 'demo',
      userName: 'Demo member',
      stars,
      comment: comment.trim(),
      created: new Date().toISOString(),
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      setMessage('Unable to save. Please enable browser storage and try again.')
      return
    }
    setReview(next)
    setActive(false)
    setMessage(
      review
        ? 'Your review has been updated.'
        : 'Thank you! Your review has been saved.',
    )
  }

  return (
    <section className="aok-ratings" aria-labelledby="rating-title">
      <Row className="align-items-center gy-4">
        <Col lg={5}>
          <p className="eyebrow">Visitor feedback</p>
          <h2 id="rating-title">
            Your experience
            <br />
            <span className="accent">matters.</span>
          </h2>
          <p className="muted-text">
            What stayed with you after your visit? Tell us what you enjoyed and
            what we could improve.
          </p>
        </Col>
        <Col lg={7}>
          <div className="aok-feedback">
            {active ? (
              <Form onSubmit={submit}>
                <h3>How would you rate us?</h3>
                <StarRating value={stars} onChange={setStars} />
                <Form.Group controlId="visitor-comment">
                  <Form.Label>Tell us why you chose this rating</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={comment}
                    maxLength={2000}
                    onChange={(event) => setComment(event.target.value)}
                  />
                </Form.Group>
                <small className="muted-text">
                  10–2,000 characters · {comment.length} entered
                </small>
                <div className="d-flex flex-wrap gap-2 mt-3">
                  <Button type="submit" className="submit-btn">
                    {review ? 'Update review' : 'Submit review'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline-light"
                    onClick={() => {
                      setActive(false)
                      setMessage('')
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </Form>
            ) : (
              <>
                <h3>Member feedback</h3>
                <p className="muted-text">
                  Try the demo profile. Your review is saved only in this
                  browser.
                </p>
                <Button className="submit-btn" onClick={openForm}>
                  {review ? 'Edit my review' : 'Continue as demo member'}
                </Button>
              </>
            )}
            <div role="status" className="accent">
              {message && <p className="mt-3 mb-0">{message}</p>}
            </div>
          </div>
        </Col>
      </Row>
      <VisitorReviews reviews={review ? [review, ...samples] : samples} />
    </section>
  )
}
