import { useState } from "react";

const fields = [
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["office", "Office"],
];

function ProfileForm({ profile, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: profile.name,
    phone: profile.phone,
    email: profile.email,
    office: profile.office,
  });

  function change(field, value) {
    setForm({ ...form, [field]: value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    const name = form.name.trim();
    if (!name) {
      return;
    }
    const initials = name
      .split(/\s+/)
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    onSave({ ...profile, ...form, name, initials });
  }

  return (
    <form className="profile-form" onSubmit={handleSubmit}>
      {fields.map(([field, label]) => (
        <label key={field} className="field">
          <span className="card-label">{label}</span>
          <input
            className="input"
            value={form[field]}
            onChange={(event) => change(field, event.target.value)}
            required
          />
        </label>
      ))}
      <div className="row-actions">
        <button className="button" type="submit">
          Save
        </button>
        <button className="button button-ghost" type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ProfileForm;
