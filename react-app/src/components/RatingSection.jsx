import { useEffect, useState } from 'react'
import { Button, Form } from 'react-bootstrap'
import StarRating from './StarRating'
import VisitorReviews from './VisitorReviews'
import { page } from './siteLinks'

const app = window.Observatory

function readReviews() {
  const reviews = [...app.getData().ratings].sort((a, b) =>
    b.created.localeCompare(a.created),
  )
  return { reviews, member: app.getCurrentUser() }
}

function ReviewForm({ member, existing, refresh }) {
  const [stars, setStars] = useState(Number(existing?.stars || 0))
  const [comment, setComment] = useState(existing?.comment || '')
  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const user = app.getCurrentUser()
    if (!user || user.id !== member.id) return refresh()
    if (!stars)
      return app.showMessage(
        form,
        'Please choose between 1 and 5 stars.',
        false,
      )
    if (comment.trim().length < 10)
      return app.showMessage(
        form,
        'Please write at least 10 characters explaining your rating.',
        false,
      )
    try {
      app.addRating({
        userId: user.id,
        userName: user.firstName + ' ' + user.lastName.charAt(0) + '.',
        stars,
        comment: comment.trim(),
      })
      refresh()
      app.showMessage(form, 'Thank you! Your review has been saved.', true)
    } catch {
      app.showMessage(
        form,
        'Unable to save your review. Please try again.',
        false,
      )
    }
  }
  return (
    <Form className="demo-form" id="rating-form" noValidate onSubmit={submit}>
      <span className="auth-index">RATE YOUR VISIT</span>
      <h3>How would you rate us?</h3>
      <StarRating value={stars} onChange={setStars} />
      <p className="rating-value-label">
        {stars ? stars + ' out of 5 stars' : 'Select 1 to 5 stars'}
      </p>
      <label htmlFor="rating-comment">Tell us why you chose this rating</label>
      <Form.Control
        as="textarea"
        id="rating-comment"
        name="comment"
        rows={4}
        maxLength={2000}
        placeholder="Share what you enjoyed or what we could improve..."
        required
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <p className="form-message" aria-live="polite" />
      <Button className="button button-primary auth-submit" type="submit">
        {existing ? (
          'Update review'
        ) : (
          <>
            Submit review <span className="button-arrow">↗</span>
          </>
        )}
      </Button>
      <p className="rating-edit-note">
        You can update your rating and comment later.
      </p>
    </Form>
  )
}

export default function RatingSection() {
  const [{ reviews, member }, setData] = useState(readReviews)
  function refresh() {
    setData(readReviews())
  }
  useEffect(() => {
    window.addEventListener('storage', refresh)
    window.addEventListener('pageshow', refresh)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('pageshow', refresh)
    }
  }, [])
  return (
    <section
      className="observatory-rating page-container"
      aria-labelledby="rating-title"
    >
      <div className="rating-intro">
        <p className="eyebrow">AOK / MEMBER FEEDBACK</p>
        <h2 id="rating-title">
          Your experience
          <br />
          <span>matters.</span>
        </h2>
        <p>
          Have you visited the Observatory? Share your experience and help us
          make every visit better.
        </p>
      </div>
      <div className="rating-panel">
        {member ? (
          <ReviewForm
            key={member.id}
            member={member}
            existing={reviews.find((item) => item.userId === member.id)}
            refresh={refresh}
          />
        ) : (
          <div className="rating-login-prompt">
            <h3>Member feedback</h3>
            <p>
              Please <a href={page('login.html')}>sign in</a> to rate the
              Observatory and leave a comment.
            </p>
          </div>
        )}
      </div>
      <VisitorReviews reviews={reviews} />
    </section>
  )
}
