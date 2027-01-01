import BarList from "../components/BarList";
import { toCsv, downloadCsv } from "../utils/csv";
import "../styles/reports.css";

function countBy(items, field, labels) {
  return labels.map((label) => ({
    label,
    value: items.filter((item) => item[field] === label).length,
  }));
}

function ReportsPage({ villages, plots, requests }) {
  const plotsByStatus = countBy(plots, "status", ["Verified", "Pending", "Disputed"]);
  const requestsByStatus = countBy(requests, "status", ["Pending", "Approved", "Rejected"]);
  const plotsByVillage = villages.map((village) => ({
    label: village.name,
    value: plots.filter((plot) => plot.village === village.name).length,
  }));

  function exportPlots() {
    const rows = plots.map((plot) => [plot.id, plot.village, plot.area, plot.owner, plot.status]);
    downloadCsv("grammap-plots.csv", toCsv(["Plot", "Village", "Area", "Owner", "Status"], rows));
  }

  function exportRequests() {
    const rows = requests.map((item) => [
      item.id,
      item.plotId,
      item.village,
      item.type,
      item.applicant,
      item.date,
      item.status,
    ]);
    downloadCsv(
      "grammap-requests.csv",
      toCsv(["ID", "Plot", "Village", "Type", "Applicant", "Date", "Status"], rows)
    );
  }

  return (
    <>
      <div className="card report-actions">
        <div>
          <h2 className="card-title">Export</h2>
          <p className="card-note">Download the data currently shown in the dashboard.</p>
        </div>
        <div className="row-actions">
          <button className="button" onClick={exportPlots}>
            Plots CSV
          </button>
          <button className="button" onClick={exportRequests}>
            Requests CSV
          </button>
          <button className="button button-ghost" onClick={() => window.print()}>
            Print
          </button>
        </div>
      </div>
      <div className="report-grid">
        <BarList title="Plots by status" items={plotsByStatus} />
        <BarList title="Plots by village" items={plotsByVillage} />
        <BarList title="Requests by status" items={requestsByStatus} />
      </div>
    </>
  );
}

export default ReportsPage;
