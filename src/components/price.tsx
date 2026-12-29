export function Price({ rupees }: { rupees: number | null }) {
  if (rupees === null) return <span className="text-sm font-bold whitespace-nowrap text-muted">Ask for price</span>
  return <span className="text-lg font-extrabold whitespace-nowrap text-brick">₹{rupees.toLocaleString('en-IN')}</span>
}
