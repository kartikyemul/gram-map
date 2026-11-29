import SummaryCard from "../components/SummaryCard";
import { profile } from "../data/profile";
import "../styles/profile.css";

function ProfilePage({ villages, plots }) {
  const assigned = villages.filter((village) => profile.assignedVillages.includes(village.name));
  const registered = assigned.reduce((total, village) => total + village.plots, 0);
  const pending = plots.filter(
    (plot) => profile.assignedVillages.includes(plot.village) && plot.status === "Pending"
  ).length;

  const rows = [
    ["Phone", profile.phone],
    ["Email", profile.email],
    ["Office", profile.office],
    ["In service since", profile.joined],
    ["Villages", profile.assignedVillages.join(", ")],
  ];

  return (
    <>
      <div className="card profile-card">
        <div className="profile-avatar">{profile.initials}</div>
        <div>
          <h2 className="profile-heading">{profile.name}</h2>
          <p className="card-note">{profile.role}</p>
        </div>
      </div>

      <section className="summary-grid">
        <SummaryCard
          label="Assigned Villages"
          value={assigned.length}
          note={profile.assignedVillages.join(", ")}
        />
        <SummaryCard label="Registered Plots" value={registered} note="In assigned villages" />
        <SummaryCard label="Pending Plots" value={pending} note="Awaiting review" />
      </section>

      <div className="card">
        <h2 className="card-title">Contact and Office</h2>
        <dl className="details">
          {rows.map(([label, value]) => (
            <div key={label} className="detail-row">
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </>
  );
}

export default ProfilePage;
