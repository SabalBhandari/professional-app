import { useState } from "react";

function ProfessionalCard({ professional }) {
  const [count, setCount] = useState(0);

  function handleContact() {
    console.log(`Contacting ${professional.name}`);
  }

  return (
    <div className="professional-card">
      <h2 className="professional-name">{professional.name}</h2>
      <h3 className="professional-title">{professional.title}</h3>

      <p className="professional-email">{professional.email}</p>

      <button type="button" className="link-button">
        Show info
      </button>

      <p className="professional-description">{professional.description}</p>

      <div className="card-actions">
        <button
          type="button"
          className="btn"
          onClick={() => setCount(count + 1)}
        >
          Clicked {count} times
        </button>
        <button type="button" className="btn" onClick={handleContact}>
          Contact
        </button>
        <button type="button" className="btn">
          Edit
        </button>
        <button type="button" className="btn btn-danger">
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProfessionalCard;
