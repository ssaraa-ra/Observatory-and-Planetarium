export default function StarRating({ value, onChange }) {
  return (
    <fieldset className="aok-stars">
      <legend className="visually-hidden">Choose a rating</legend>
      {[1, 2, 3, 4, 5].map((number) => (
        <label key={number}>
          <input
            className="visually-hidden"
            type="radio"
            name="stars"
            value={number}
            checked={value === number}
            aria-label={number + ' out of 5'}
            onChange={() => onChange(number)}
          />
          <span className={number <= value ? 'lit' : ''} aria-hidden="true">
            ★
          </span>
        </label>
      ))}
      <p className="muted-text">
        {value ? value + ' out of 5 stars' : 'Select 1 to 5 stars'}
      </p>
    </fieldset>
  )
}
