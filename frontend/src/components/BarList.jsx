function BarList({ title, items }) {
  const max = Math.max(1, ...items.map((item) => item.value));

  return (
    <div className="card">
      <h2 className="card-title">{title}</h2>
      <ul className="bars">
        {items.map((item) => (
          <li key={item.label} className="bar-row">
            <span className="bar-label">{item.label}</span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: (item.value / max) * 100 + "%" }}></span>
            </span>
            <span className="bar-value">{item.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BarList;
