import { useState } from "react";
import "../styles/tables.css";

const columns = [
  ["id", "Plot"],
  ["village", "Village"],
  ["area", "Area"],
  ["owner", "Owner"],
  ["status", "Status"],
];

const statuses = ["Verified", "Pending", "Disputed"];

function PlotTable({ plots, onStatusChange }) {
  const [sort, setSort] = useState({ field: "", direction: "asc" });

  if (plots.length === 0) {
    return <p className="empty-note">No plots to show.</p>;
  }

  function toggleSort(field) {
    setSort((current) =>
      current.field === field
        ? { field, direction: current.direction === "asc" ? "desc" : "asc" }
        : { field, direction: "asc" }
    );
  }

  function arrow(field) {
    if (sort.field !== field) {
      return "";
    }
    return sort.direction === "asc" ? " \u25B2" : " \u25BC";
  }

  function ariaSort(field) {
    if (sort.field !== field) {
      return "none";
    }
    return sort.direction === "asc" ? "ascending" : "descending";
  }

  const rows = sort.field
    ? [...plots].sort((a, b) => {
        const result = String(a[sort.field]).localeCompare(String(b[sort.field]), undefined, {
          numeric: true,
        });
        return sort.direction === "asc" ? result : -result;
      })
    : plots;

  return (
    <div className="table-wrap">
      <table className="plot-table">
        <thead>
          <tr>
            {columns.map(([field, label]) => (
              <th key={field} aria-sort={ariaSort(field)}>
                <button className="sort-button" onClick={() => toggleSort(field)}>
                  {label}
                  {arrow(field)}
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((plot) => (
            <tr key={plot.id}>
              <td>{plot.id}</td>
              <td>{plot.village}</td>
              <td>{plot.area}</td>
              <td>{plot.owner}</td>
              <td>
                {onStatusChange ? (
                  <select
                    className="input status-select"
                    value={plot.status}
                    aria-label={"Status of plot " + plot.id}
                    onChange={(event) => onStatusChange(plot.id, event.target.value)}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className={"badge badge-" + plot.status.toLowerCase()}>{plot.status}</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PlotTable;
