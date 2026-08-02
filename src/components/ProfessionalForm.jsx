function ProfessionalForm() {
  return (
    <form className="professional-form" noValidate>
      <h2 className="form-title">Add a professional</h2>

      <div className="form-row">
        <label className="form-label" htmlFor="name">
          Name
        </label>
        <input id="name" name="name" className="form-input" />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="title">
          Title
        </label>
        <input id="title" name="title" className="form-input" />
      </div>

      <div className="form-row">
        <label className="form-label" htmlFor="email">
          Email
        </label>
        <input id="email" name="email" type="email" className="form-input" />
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
