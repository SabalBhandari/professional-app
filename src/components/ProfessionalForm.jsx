import { useEffect, useState } from "react";

const EMPTY_FORM = {
  name: "",
  title: "",
  email: "",
  description: "",
};

function ProfessionalForm({
  onSubmit,
  editingProfessional,
  onCancel,
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(editingProfessional);

  useEffect(() => {
    if (editingProfessional) {
      setForm({
        name: editingProfessional.name,
        title: editingProfessional.title,
        email: editingProfessional.email,
        description: editingProfessional.description,
      });

      setErrors({});
    } else {
      setForm(EMPTY_FORM);
      setErrors({});
    }
  }, [editingProfessional]);

  function handleChange(e) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (form.title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      newErrors.email = "Please enter a valid email";
    }

    if (form.description.trim().length < 20) {
      newErrors.description =
        "Description must be at least 20 characters";
    }

    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    // Don't submit if there are validation errors
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onSubmit(form);

    // Only reset when adding.
    // When editing, App will change editingProfessional
    // and the useEffect will handle the form.
    if (!isEditing) {
      setForm(EMPTY_FORM);
    }
  }

  function handleCancel() {
    setForm(EMPTY_FORM);
    setErrors({});
    onCancel();
  }

  return (
    <form
      className="professional-form"
      onSubmit={handleSubmit}
      noValidate
    >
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

        {errors.name && (
          <span className="form-error">{errors.name}</span>
        )}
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

        {errors.title && (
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
        />

        {errors.email && (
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
        />

        {errors.description && (
          <span className="form-error">
            {errors.description}
          </span>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {isEditing ? "Save Changes" : "Add Professional"}
        </button>

        {isEditing && (
          <button
            type="button"
            className="btn"
            onClick={handleCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ProfessionalForm;