/**
 * SkipLink.jsx — Accessible skip-to-content landmark link
 */
export default function SkipLink({ targetId = 'main-content' }) {
  return (
    <a className="skip-link" href={`#${targetId}`}>
      Skip to main content
    </a>
  )
}
