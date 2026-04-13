export default function TopNav({ appName }) {
  return (
    <div className="top-navbar">
      <div className="navbar-logo">{appName}</div>
      <div className="navbar-note">Next.js · Vercel · Folksonomia semântica</div>
    </div>
  );
}
