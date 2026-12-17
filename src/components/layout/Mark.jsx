/** The Threatitect mark, drawn from the brand artwork. */
export const markPaths = [
  'M414 14H904L996 119V333L863 466V155L849 128H519Z',
  'M570 186H740L749 195V371Z',
  'M993 14H1263L1128 158Z',
];

export default function Mark({ onDark = false, className = '' }) {
  return (
    <svg viewBox="414 14 849 452" aria-hidden="true" className={className}>
      {markPaths.map((d, i) => <path key={d} d={d} fill={i === 2 ? '#0066FF' : onDark ? '#FFFFFF' : '#0A2540'} />)}
    </svg>
  );
}
