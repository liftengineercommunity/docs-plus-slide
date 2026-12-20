export function StarButton({ title, starred, toggle }: { title: string; starred: boolean; toggle: () => void }) {
  return (
    <button type="button" className="star-toggle" aria-pressed={starred} aria-label={`${title}にスターを付ける`}
      onClick={toggle}>
      <span aria-hidden="true">{starred ? '★' : '☆'}</span>
    </button>
  )
}
