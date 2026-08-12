import { useState } from "react";
import "./App.css";
import ProfessionalCard from "./components/ProfessionalCard";
import ProfessionalForm from "./components/ProfessionalForm";

const SEED_PROFESSIONALS = [
  {
    id: "p1",
    name: "John Doe",
    title: "Software Engineer",
    email: "john.doe@example.com",
    description:
      "John is a highly skilled software engineer with over 10 years of experience in developing web applications. He specializes in React and Node.js and has a passion for creating user-friendly interfaces.",
  },
  {
    id: "p2",
    name: "Ram",
    title: "Doctor",
    email: "ram@example.com",
    description:
      "Ram is a dedicated doctor with over 15 years of experience in providing quality healthcare. He specializes in internal medicine and is known for his compassionate approach to patient care.",
  },
  {
    id: "p3",
    name: "Jane Smith",
    title: "Graphic Designer",
    email: "jane.smith@example.com",
    description:
      "Jane is a creative graphic designer with a keen eye for detail. She has worked on numerous branding projects and is skilled in Adobe Creative Suite, including Photoshop and Illustrator.",
  },
];

function App() {
  const [professionals, setProfessionals] = useState(SEED_PROFESSIONALS);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);

  const visible = professionals.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  function handleSubmit(values) {
    if (editingId) {
      // Update existing professional
      setProfessionals((prev) =>
        prev.map((professional) =>
          professional.id === editingId
            ? { ...professional, ...values }
            : professional
        )
      );

      setEditingId(null);
    } else {
      // Add new professional
      setProfessionals((prev) => [
        ...prev,
        {
          ...values,
          id: crypto.randomUUID(),
        },
      ]);
    }
  }

  function handleEdit(professional) {
    setEditingId(professional.id);
  }

  function handleDelete(id) {
    const professional = professionals.find((p) => p.id === id);

    if (!window.confirm(`Delete ${professional.name}?`)) {
      return;
    }

    setProfessionals((prev) =>
      prev.filter((professional) => professional.id !== id)
    );

    // If deleting the person currently being edited,
    // return the form to Add mode.
    if (editingId === id) {
      setEditingId(null);
    }
  }

  function handleCancelEdit() {
    setEditingId(null);
  }

  const editingProfessional = professionals.find(
    (professional) => professional.id === editingId
  );

  return (
    <div className="main-page">
      <h1 className="page-title">Search Professionals</h1>

      <div className="page-body">
        <input
          className="search-input"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name…"
          aria-label="Search professionals by name"
        />

        <ProfessionalForm
          onSubmit={handleSubmit}
          editingProfessional={editingProfessional}
          onCancel={handleCancelEdit}
        />

        {visible.length === 0 ? (
          <p className="state-message">No professionals found</p>
        ) : (
          <div className="professional-cards-container">
            {visible.map((professional) => (
              <ProfessionalCard
                key={professional.id}
                professional={professional}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;