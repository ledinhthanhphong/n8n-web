import { Switch } from "@mui/material";
import { useFormik } from "formik";
import { Link } from "react-router-dom";

import { USER_STATUS } from "../../configs/constants";
import { formatDate } from "../../utils/blog-resource.util";
import { showError } from "../../utils/toast";
import { toUserFormValues } from "../../utils/user.util";
import { userUpdateSchema } from "../../validation/user.validation";
import FormQuoteField from "../form/FormQuoteField";
import UserIdentity from "./UserIdentity";
import UserStatus from "./UserStatus";

const UserForm = ({ user, cancelTo, onSubmit }) => {
  const form = useFormik({
    initialValues: toUserFormValues(user),
    validationSchema: userUpdateSchema,
    onSubmit: async (values) => {
      try {
        await onSubmit(userUpdateSchema.cast(values));
      } catch (error) {
        showError(error?.message || "Update failed");
      }
    },
  });

  return (
    <form className="admin-card user-form" onSubmit={form.handleSubmit} noValidate>
      <div className="user-form__summary">
        <UserIdentity user={user} />
        <UserStatus status={user.status} />
        <span>Joined {formatDate(user.created_at, "en-US")}</span>
      </div>

      <div className="user-form__fields">
        <FormQuoteField id="display_name" title="Display name" form={form} className="user-form__wide" />
        <FormQuoteField id="email" type="email" title="Email" form={form} />
        <FormQuoteField id="phone" type="tel" title="Phone" form={form} />

        <label className="user-form__switch user-form__wide">
          <span>
            <strong>Active account</strong>
            Inactive users are signed out and cannot log in.
          </span>
          <Switch
            color="secondary"
            name="status"
            checked={form.values.status === USER_STATUS.ACTIVE}
            onChange={(_, checked) =>
              form.setFieldValue("status", checked ? USER_STATUS.ACTIVE : USER_STATUS.INACTIVE)
            }
          />
        </label>
      </div>

      <div className="user-form__actions">
        <Link to={cancelTo} className="admin-btn">
          Cancel
        </Link>
        <button type="submit" className="admin-btn admin-btn--primary" disabled={!form.dirty || form.isSubmitting}>
          {form.isSubmitting ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
};

export default UserForm;
