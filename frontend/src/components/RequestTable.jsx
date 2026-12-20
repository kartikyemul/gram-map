function RequestTable({ requests, busy, onDecide }) {
  if (requests.length === 0) {
    return <p className="empty-note">No requests to show.</p>;
  }

  return (
    <div className="table-wrap">
      <table className="plot-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Plot</th>
            <th>Village</th>
            <th>Type</th>
            <th>Applicant</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => (
            <tr key={request.id}>
              <td>{request.id}</td>
              <td>{request.plotId}</td>
              <td>{request.village}</td>
              <td>{request.type}</td>
              <td>{request.applicant}</td>
              <td>{request.date}</td>
              <td>
                <span className={"badge badge-" + request.status.toLowerCase()}>
                  {request.status}
                </span>
              </td>
              <td>
                {request.status === "Pending" ? (
                  <div className="row-actions">
                    <button
                      className="button button-small"
                      disabled={busy}
                      onClick={() => onDecide(request.id, "Approved")}
                    >
                      Approve
                    </button>
                    <button
                      className="button button-small button-ghost"
                      disabled={busy}
                      onClick={() => onDecide(request.id, "Rejected")}
                    >
                      Reject
                    </button>
                  </div>
                ) : (
                  "-"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RequestTable;
