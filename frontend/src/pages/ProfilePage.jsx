import { useState } from "react";
import SummaryCard from "../components/SummaryCard";
import ProfileForm from "../components/ProfileForm";
import "../styles/profile.css";

function ProfilePage({ profile, villages, plots, onSaveProfile }) {
  const [editing, setEditing] = useState(false);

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

  function handleSave(updated) {
    onSaveProfile(updated);
    setEditing(false);
  }

  return (
    <>
      <div className="card profile-card">
        <div className="profile-avatar">{profile.initials}</div>
        <div>
          <h2 className="profile-heading">{profile.name}</h2>
          <p className="card-note">{profile.role}</p>
        </div>
        {!editing && (
          <button
            className="button button-small button-ghost profile-edit"
            onClick={() => setEditing(true)}
          >
            Edit profile
          </button>
        )}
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
        <h2 className="card-title">{editing ? "Edit Details" : "Contact and Office"}</h2>
        {editing ? (
          <ProfileForm profile={profile} onSave={handleSave} onCancel={() => setEditing(false)} />
        ) : (
          <dl className="details">
            {rows.map(([label, value]) => (
              <div key={label} className="detail-row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </>
  );
}

export default ProfilePage;
