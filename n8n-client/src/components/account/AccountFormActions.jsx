const AccountFormActions = ({ form, submitLabel }) => (
  <div className="user-form__actions">
    {form.dirty && (
      <button type="button" className="admin-btn" disabled={form.isSubmitting} onClick={() => form.resetForm()}>
        Cancel
      </button>
    )}
    <button type="submit" className="admin-btn admin-btn--primary" disabled={!form.dirty || form.isSubmitting}>
      {form.isSubmitting ? "Saving..." : submitLabel}
    </button>
  </div>
);

export default AccountFormActions;
