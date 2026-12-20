import { useState } from "react";

const types = ["Ownership transfer", "Boundary survey", "Land use change", "Mutation entry"];

function RequestForm({ plots, onAdd }) {
  const [plotId, setPlotId] = useState("");
  const [type, setType] = useState(types[0]);
  const [applicant, setApplicant] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await onAdd({ plotId, type, applicant });
      setApplicant("");
      setMessage("Request submitted as Pending.");
    } catch (error) {
      setMessage("Could not submit the request. Check that the backend is running.");
    }
  }

  return (
    <div>
      <form className="inline-form" onSubmit={handleSubmit}>
        <select
          className="input"
          value={plotId}
          onChange={(event) => setPlotId(event.target.value)}
          required
        >
          <option value="">Select plot</option>
          {plots.map((plot) => (
            <option key={plot.id} value={plot.id}>
              {plot.id} - {plot.village}
            </option>
          ))}
        </select>
        <select className="input" value={type} onChange={(event) => setType(event.target.value)}>
          {types.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <input
          className="input"
          placeholder="Applicant name"
          value={applicant}
          onChange={(event) => setApplicant(event.target.value)}
          required
        />
        <button className="button" type="submit">
          Submit request
        </button>
      </form>
      {message && <p className="card-note">{message}</p>}
    </div>
  );
}

export default RequestForm;
