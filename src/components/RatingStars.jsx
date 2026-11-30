const STAR_PATH = 'M12 2.8l2.78 5.64 6.23.9-4.5 4.38 1.06 6.2L12 17l-5.57 2.92 1.06-6.2-4.5-4.38 6.23-.9L12 2.8Z'

export default function RatingStars() {
  return (
    <div className="review-stars" aria-label="Calificación de 5 de 5 estrellas">
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 24 24"
          className="review-star"
          style={{ '--star-delay': `${index * 60}ms` }}
          aria-hidden="true"
        >
          <path d={STAR_PATH} fill="currentColor" />
        </svg>
      ))}
    </div>
  )
}
