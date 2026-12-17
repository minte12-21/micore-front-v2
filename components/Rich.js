// Turns "Smart *Solutions* for You" into text with the starred part highlighted.
export default function Rich({ text }) {
  return String(text).split(/\*(.+?)\*/g).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}
