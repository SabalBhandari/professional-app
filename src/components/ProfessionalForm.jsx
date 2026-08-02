import { useState } from "react";

const EMPTY_FORM = { name: "", title: "", email: "", description: "" };

function ProfessionalForm({ onSubmit }) {
  const [form, setForm] = useState(EMPTY_FORM);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit(form);
    setForm(EMPTY_FORM);
  }

  return (
    <form className="professional-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">Add a professional</h2>

      <div className="form-row">
        <label className="form-label" htmlFor="name">
          Name
        </label>
        <input
          id="name"
          name="name"
          className="form-input"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          className="form-input"
          value={form.title}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className="form-input"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className="form-input form-textarea"
          rows={4}
          value={form.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          Add Professional
        </button>
      </div>
    </form>
  );
}

export default ProfessionalForm;
