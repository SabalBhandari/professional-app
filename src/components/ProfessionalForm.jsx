import { useState } from "react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FIELDS = ["name", "title", "email", "description"];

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

  // Step 7d — a rule that isn't just a length check.
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    errors.email = "Enter a valid email address";
  }

  if (form.description.trim().length < 20) {
    errors.description = "Please write at least 20 characters";
  }

  return errors;
}

function ProfessionalForm({ initialValues, isEditing, onSubmit, onCancel }) {
  // Step 6d — this component owns all three pieces of form state.
  const [form, setForm] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Step 6b — one handler for every field, matched up by the `name`
  // attribute. [e.target.name] is a computed property name: evaluate it,
  // then use the result as the key.
  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  // Step 7c — a field only counts as "touched" once you've left it, so
  // errors don't shout at you before you've typed anything.
  function handleBlur(e) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
    setErrors(validate(form));
  }

  function handleSubmit(e) {
    // Without this the browser navigates and every piece of state is gone.
    e.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);
    setTouched(Object.fromEntries(FIELDS.map((field) => [field, true])));

    if (Object.keys(nextErrors).length > 0) return;

    onSubmit(form);

    // Step 6c — reset afterwards. Leaving `editingId` behind remounts this
    // component and clears it for free, but a plain "add" never changes the
    // key, so the create path has to clear itself.
    setForm(initialValues);
    setErrors({});
    setTouched({});
  }

  // Show a message only once the field has been touched.
  function errorFor(field) {
    return touched[field] ? errors[field] : undefined;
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
          onBlur={handleBlur}
        />
        {errorFor("name") && <span className="form-error">{errors.name}</span>}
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
          onBlur={handleBlur}
        />
        {errorFor("title") && (
          <span className="form-error">{errors.title}</span>
        )}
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
          onBlur={handleBlur}
        />
        {errorFor("email") && (
          <span className="form-error">{errors.email}</span>
        )}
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
          onBlur={handleBlur}
        />
        {errorFor("description") && (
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
