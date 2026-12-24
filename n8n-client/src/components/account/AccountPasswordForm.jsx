import { useFormik } from "formik";

import { PASSWORD_INITIAL_VALUES } from "../../configs/constants";
import { showError } from "../../utils/toast";
import { userChangePasswordSchema } from "../../validation/user.validation";
import FormPasswordField from "../form/FormPasswordField";
import AccountFormActions from "./AccountFormActions";

const AccountPasswordForm = ({ onSubmit }) => {
  const form = useFormik({
    initialValues: PASSWORD_INITIAL_VALUES,
    validationSchema: userChangePasswordSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        await onSubmit(values);
        resetForm();
      } catch (error) {
        showError(error?.message || "Unable to change your password");
      }
    },
  });

  return (
    <form className="admin-card" aria-labelledby="password-title" onSubmit={form.handleSubmit} noValidate>
      <div className="account-form__header">
        <h2 id="password-title">Password</h2>
        <p>Use at least 8 characters.</p>
      </div>

      <div className="user-form__fields">
        <FormPasswordField
          id="old_password"
          title="Current password"
          autoComplete="current-password"
          form={form}
          className="user-form__wide"
        />
        <FormPasswordField id="new_password" title="New password" autoComplete="new-password" form={form} />
        <FormPasswordField
          id="new_password_repeat"
          title="Confirm new password"
          autoComplete="new-password"
          form={form}
        />
      </div>

      <AccountFormActions form={form} submitLabel="Change password" />
    </form>
  );
};

export default AccountPasswordForm;
