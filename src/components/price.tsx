export function Price({ rupees }: { rupees: number | null }) {
  return (
    <strong className="price">
      {rupees === null ? 'Ask for price' : `₹${rupees.toLocaleString('en-IN')}`}
    </strong>
  )
}
