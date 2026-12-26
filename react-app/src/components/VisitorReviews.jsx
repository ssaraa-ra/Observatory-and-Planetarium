export default function VisitorReviews({ reviews }) {
  const total = reviews.reduce((sum, review) => sum + Number(review.stars), 0)
  const average = reviews.length ? (total / reviews.length).toFixed(1) : null

  return (
    <section aria-labelledby="visitor-title" className="rating-reviews-wrap">
      <div className="panel-heading">
        <div>
          <span className="auth-index">COMMUNITY VOICES</span>
          <h3 id="visitor-title">Visitor reviews</h3>
        </div>
        <span className="rating-average" aria-live="polite">
          {average
            ? average +
              ' / 5 · ' +
              reviews.length +
              (reviews.length === 1 ? ' review' : ' reviews')
            : 'No ratings yet'}
        </span>
      </div>
      <div className="rating-reviews">
        {!reviews.length && (
          <p className="empty-state">
            Be the first member to share an Observatory review.
          </p>
        )}
        {reviews.map((review) => (
          <article className="rating-review" key={review.userId}>
            <div className="rating-review-top">
              <strong>{review.userName}</strong>
              <span
                className="review-stars"
                role="img"
                aria-label={review.stars + ' out of 5 stars'}
              >
                {'★'.repeat(review.stars)}
                <span className="empty-stars">
                  {'★'.repeat(5 - review.stars)}
                </span>
              </span>
            </div>
            <p>{review.comment}</p>
            <small>{window.Observatory.formatDate(review.created)}</small>
          </article>
        ))}
      </div>
    </section>
  )
}
