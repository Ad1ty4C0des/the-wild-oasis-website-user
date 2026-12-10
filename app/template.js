// Re-mounts on every navigation, so each page arrives with a short crossfade.
export default function Template({ children }) {
  return <div className="page-fade">{children}</div>;
}
