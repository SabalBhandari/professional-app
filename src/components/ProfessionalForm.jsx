import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Step 7a — plain JavaScript. No React, no hooks, no rendering.
// Takes an object, returns an object. An empty result means "valid".
function validate(form) {
  const errors = {};

  if (!form.name.trim()) {
    errors.name = "Name is required";
  }

  if (form.title.trim().length < 3) {
    errors.title = "Title must be at least 3 characters";
  }

  // Step 7c — a rule that isn't just a length check.
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (form.description.trim().length < 20) {
    errors.description = "Please write at least 20 characters";
  }

  return errors;
}

function ProfessionalForm({ initialValues, isEditing, onSubmit, onCancel }) {
  // Step 6d — this component owns the form values and their error messages.
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});

  // Step 6b — one handler for every field, matched up by the `name`
  // attribute. [e.target.name] is a computed property name: evaluate it,
  // then use the result as the key.
  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    // Without this the browser navigates and every piece of state is gone.
    e.preventDefault();

    // Step 7b — validate on submit. If anything is wrong, store the
    // messages and stop before calling onSubmit.
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    onSubmit(form);

    // Step 6c — reset afterwards. Leaving `editingId` behind remounts this
    // component and clears it for free, but a plain "add" never changes the
    // key, so the create path has to clear itself.
    setForm(initialValues);
    setErrors({});
  }

  return (
    <form className="professional-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">
        {isEditing ? "Edit professional" : "Add a professional"}
      </h2>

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
        {errors.name && <span className="form-error">{errors.name}</span>}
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
        {errors.title && <span className="form-error">{errors.title}</span>}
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
        {errors.email && <span className="form-error">{errors.email}</span>}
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
        {errors.description && (
          <span className="form-error">{errors.description}</span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Save Changes" : "Add Professional"}
        </button>

        {isEditing && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ProfessionalForm;
