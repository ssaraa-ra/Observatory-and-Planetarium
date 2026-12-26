export default function VisitorReviews({ reviews }) {
  const total = reviews.reduce((sum, review) => sum + review.stars, 0)
  const average = reviews.length ? (total / reviews.length).toFixed(1) : null

  return (
    <section aria-labelledby="visitor-title" className="aok-voices">
      <div className="voices-heading">
        <div>
          <span>COMMUNITY VOICES</span>
          <h3 id="visitor-title">Visitor reviews</h3>
        </div>
        <span aria-live="polite">
          {average
            ? average +
              ' / 5 · ' +
              reviews.length +
              (reviews.length === 1 ? ' review' : ' reviews')
            : 'No ratings yet'}
        </span>
      </div>
      <div className="aok-review-list">
        {reviews.map((review) => (
          <article key={review.userId}>
            <div className="voices-top">
              <strong>{review.userName}</strong>
              <span
                className="voices-stars"
                role="img"
                aria-label={review.stars + ' out of 5 stars'}
              >
                {'★'.repeat(review.stars)}
                <span className="voices-empty">
                  {'★'.repeat(5 - review.stars)}
                </span>
              </span>
            </div>
            <p>{review.comment}</p>
            <small>
              {new Date(review.created).toLocaleDateString('en-GB', {
                day: 'numeric', month: 'short', year: 'numeric',
              })}
            </small>
          </article>
        ))}
      </div>
    </section>
  )
}
