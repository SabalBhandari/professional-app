import { useState } from "react";
import "./App.css";
import ProfessionalCard from "./components/ProfessionalCard";
import ProfessionalForm from "./components/ProfessionalForm";

const EMPTY_FORM = {
  name: "",
  title: "",
  email: "",
  description: "",
};

// Step 4d — every professional gets an id, so React can tell them apart
// by identity instead of by position in the array.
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
  // Step 4a — the list lives here, in the closest shared parent.
  // A card can't delete itself out of a list it doesn't own.
  const [professionals, setProfessionals] = useState(SEED_PROFESSIONALS);
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Step 5 — derived, not stored. Recalculated on every render, so it can
  // never drift out of sync with `professionals`.
  const visible = professionals.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()),
  );

  const editing = professionals.find((p) => p.id === editingId);

  function handleSubmit(values) {
    if (editingId) {
      // Update: .map returns a changed copy for the one we want and the
      // original object for everything else.
      setProfessionals((prev) =>
        prev.map((p) => (p.id === editingId ? { ...p, ...values } : p)),
      );
    } else {
      // Create: a new array, never .push()
      setProfessionals((prev) => [
        ...prev,
        { ...values, id: crypto.randomUUID() },
      ]);
    }

    handleCancel();
  }

  // Step 8 — set state in the event handler. We already know which
  // professional was clicked, so there is nothing to "sync" in an effect.
  function handleEdit(professional) {
    setEditingId(professional.id);
  }

  function handleCancel() {
    setEditingId(null);
  }

  function handleDelete(id) {
    const professional = professionals.find((p) => p.id === id);
    if (!window.confirm(`Delete ${professional.name}?`)) return;

    // Delete: .filter drops one and returns a new array, never .splice()
    setProfessionals((prev) => prev.filter((p) => p.id !== id));

    if (editingId === id) handleCancel();
  }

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

        {/*
          Step 4, applied again: when the key changes React treats this as a
          different component and gives it fresh state — so the form fills
          itself from `initialValues` on mount. No effect syncing state.
        */}
        <ProfessionalForm
          key={editingId ?? "new"}
          initialValues={editing ?? EMPTY_FORM}
          isEditing={editingId !== null}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />

        {/* Step 3/5 — note `=== 0`, not a bare `visible.length`, or an
            empty list would render a literal 0 on the page. */}
        {visible.length === 0 && (
          <p className="state-message">No professionals found</p>
        )}

        {visible.length > 0 && (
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
