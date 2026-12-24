import { useFormik } from "formik";

import { formatDate } from "../../utils/blog-resource.util";
import { showError } from "../../utils/toast";
import { toUserFormValues } from "../../utils/user.util";
import { userUpdateProfileSchema } from "../../validation/user.validation";
import FormQuoteField from "../form/FormQuoteField";
import UserIdentity from "../user/UserIdentity";
import AccountFormActions from "./AccountFormActions";

const AccountProfileForm = ({ user, onSubmit }) => {
  const form = useFormik({
    initialValues: toUserFormValues(user),
    enableReinitialize: true,
    validationSchema: userUpdateProfileSchema,
    onSubmit: async (values) => {
      try {
        await onSubmit(userUpdateProfileSchema.cast(values, { stripUnknown: true }));
      } catch (error) {
        showError(error?.message || "Unable to update your profile");
      }
    },
  });

  return (
    <form className="admin-card" aria-label="Profile" onSubmit={form.handleSubmit} noValidate>
      <div className="user-form__summary">
        <UserIdentity user={user} />
        <span>Joined {formatDate(user.created_at, "en-US")}</span>
      </div>

      <div className="user-form__fields">
        <FormQuoteField
          id="display_name"
          title="Display name"
          autoComplete="name"
          form={form}
          className="user-form__wide"
        />
        <FormQuoteField id="email" type="email" title="Email" autoComplete="email" form={form} />
        <FormQuoteField id="phone" type="tel" title="Phone" autoComplete="tel" form={form} />
      </div>

      <AccountFormActions form={form} submitLabel="Save changes" />
    </form>
  );
};

export default AccountProfileForm;
