import useScramble from '../../hooks/useScramble';

/** Screen readers get the final text; the scramble is visual only. */
export default function ScrambleText({ text, start, delay, className = '' }) {
  const output = useScramble(text, { start, delay });
  return (
    <span className={className} aria-label={text} role="text">
      <span aria-hidden="true">{output}</span>
    </span>
  );
}
