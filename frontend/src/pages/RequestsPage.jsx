import { useState } from "react";
import RequestTable from "../components/RequestTable";
import RequestForm from "../components/RequestForm";

const filters = ["All", "Pending", "Approved", "Rejected"];

function RequestsPage({ requests, plots, onAdd, onDecide }) {
  const [filter, setFilter] = useState("Pending");
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const term = search.trim().toLowerCase();
  const visible = requests.filter(
    (item) =>
      (filter === "All" || item.status === filter) &&
      (term === "" ||
        (item.applicant + " " + item.plotId + " " + item.type + " " + item.village)
          .toLowerCase()
          .includes(term))
  );

  function countFor(name) {
    return name === "All" ? requests.length : requests.filter((item) => item.status === name).length;
  }

  async function handleDecide(id, status) {
    if (busy) {
      return;
    }
    setBusy(true);
    try {
      await onDecide(id, status);
      setMessage("Request " + id + " " + status.toLowerCase() + ".");
    } catch (error) {
      setMessage("Could not update the request. Check that the backend is running.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="card">
        <h2 className="card-title">Requests</h2>
        <div className="tabs">
          {filters.map((name) => (
            <button
              key={name}
              className={name === filter ? "tab tab-active" : "tab"}
              aria-pressed={name === filter}
              onClick={() => setFilter(name)}
            >
              {name} ({countFor(name)})
            </button>
          ))}
        </div>
        <div className="filters">
          <input
            type="search"
            className="input"
            aria-label="Search requests"
            placeholder="Search applicant, plot or type"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        {message && <p className="card-note">{message}</p>}
        <RequestTable requests={visible} busy={busy} onDecide={handleDecide} />
      </div>
      <div className="card">
        <h2 className="card-title">New Request</h2>
        <RequestForm plots={plots} onAdd={onAdd} />
      </div>
    </>
  );
}

export default RequestsPage;
