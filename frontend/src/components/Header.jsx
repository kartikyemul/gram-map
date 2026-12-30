const labels = {
  loading: "Connecting...",
  online: "API connected",
  offline: "Sample data",
};

function Header({ title, status, profile, onRetry }) {
  return (
    <header className="header">
      <h1 className="page-title">{title}</h1>
      <div className="header-right">
        <span className={"status status-" + status}>{labels[status]}</span>
        {status === "offline" && (
          <button className="link-button retry-button" onClick={onRetry}>
            Retry
          </button>
        )}
        <a href="#/profile" className="profile">
          <div className="avatar">{profile.initials}</div>
          <div>
            <div className="profile-name">{profile.name}</div>
            <div className="profile-role">{profile.role}</div>
          </div>
        </a>
      </div>
    </header>
  );
}

export default Header;
