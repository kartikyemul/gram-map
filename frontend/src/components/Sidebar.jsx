import { navItems } from "../navigation";

function Sidebar({ route, pendingCount }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">G</span>
        <span className="brand-name">GramMap</span>
      </div>
      <nav className="nav" aria-label="Main">
        {navItems.map((item) => (
          <a
            key={item.route}
            href={"#/" + item.route}
            className={item.route === route ? "nav-link active" : "nav-link"}
            aria-current={item.route === route ? "page" : undefined}
          >
            {item.label}
            {item.route === "requests" && pendingCount > 0 && (
              <span className="nav-count">{pendingCount}</span>
            )}
          </a>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
