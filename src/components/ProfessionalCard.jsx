import { useState } from "react";

function ProfessionalCard({ professional, onEdit, onDelete }) {
  // Step 3 — local state. Every card gets its own `expanded` from this one
  // line, because state belongs to the instance, not to the function.
  const [expanded, setExpanded] = useState(false);

  // Step 1 — the exercise: log this professional's name.
  function handleContact() {
    console.log(`Contacting ${professional.name}`);
  }

  return (
    <div className="professional-card">
      <h2 className="professional-name">{professional.name}</h2>
      <h3 className="professional-title">{professional.title}</h3>

      {professional.email && (
        <p className="professional-email">{professional.email}</p>
      )}

      <button
        type="button"
        className="link-button"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? "Hide info" : "Show info"}
      </button>

      {/* Step 3 — `&&` renders the description or nothing at all. */}
      {expanded && (
        <p className="professional-description">{professional.description}</p>
      )}

      <div className="card-actions">
        {/* Pass the function, don't call it. The arrow wrapper is how you
            hand React something to call later, with an argument. */}
        <button type="button" className="btn" onClick={handleContact}>
          Contact
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => onEdit(professional)}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onDelete(professional.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProfessionalCard;
