import { useState } from "react";
import RequestTable from "../components/RequestTable";
import RequestForm from "../components/RequestForm";

const filters = ["All", "Pending", "Approved", "Rejected"];

function RequestsPage({ requests, plots, onAdd, onDecide }) {
  const [filter, setFilter] = useState("Pending");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  const visible = filter === "All" ? requests : requests.filter((item) => item.status === filter);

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
              onClick={() => setFilter(name)}
            >
              {name} ({countFor(name)})
            </button>
          ))}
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
