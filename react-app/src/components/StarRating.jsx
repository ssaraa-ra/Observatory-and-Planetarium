export default function StarRating({ value, onChange }) {
  return (
    <fieldset className="star-rating">
      <legend className="visually-hidden">
        Choose a rating from 1 to 5 stars
      </legend>
      {[1, 2, 3, 4, 5].map((number) => (
        <label key={number} className={number <= value ? 'is-active' : ''}>
          <input
            type="radio"
            name="stars"
            value={number}
            required={number === 1}
            checked={value === number}
            onChange={() => onChange(number)}
          />
          <span aria-hidden="true">★</span>
          <span className="visually-hidden">
            {number} {number === 1 ? 'star' : 'stars'}
          </span>
        </label>
      ))}
    </fieldset>
  )
}
