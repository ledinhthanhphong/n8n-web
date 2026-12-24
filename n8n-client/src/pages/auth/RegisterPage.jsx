import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import userApi from "../../api/user.api";
import AuthForm from "../../components/auth/AuthForm";
import FormPasswordField from "../../components/form/FormPasswordField";
import FormQuoteField from "../../components/form/FormQuoteField";
import { REGISTER_INITIAL_VALUES } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import { userCreateSchema } from "../../validation/user.validation";

const RegisterPage = () => {
  const navigate = useNavigate();

  const form = useFormik({
    initialValues: REGISTER_INITIAL_VALUES,
    validationSchema: userCreateSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus(null);

      try {
        await userApi.create(values);
        toast.success("Account created successfully!");
        navigate(ROUTES.LOGIN, { state: { email: values.email } });
      } catch (error) {
        setStatus(error?.message || "Registration failed");
      }
    },
  });

  return (
    <AuthForm
      form={form}
      title="Create your account"
      text="Fill in your details to get started."
      submitLabel="Create account"
      submittingLabel="Creating account..."
      switchText="Already have an account?"
      switchLabel="Log in"
      switchTo={ROUTES.LOGIN}
    >
      <FormQuoteField id="full_name" title="Full name" placeholder="Your name" autoComplete="name" form={form} />
      <FormQuoteField
        id="phone"
        type="tel"
        title="Phone number"
        placeholder="Your phone number"
        autoComplete="tel"
        form={form}
      />
      <FormQuoteField
        id="email"
        type="email"
        title="Email"
        placeholder="name@company.com"
        autoComplete="email"
        form={form}
      />
      <FormPasswordField
        id="password"
        title="Password"
        placeholder="Min. 8 characters"
        autoComplete="new-password"
        form={form}
      />
      <FormPasswordField
        id="password_confirm"
        title="Confirm password"
        placeholder="Repeat password"
        autoComplete="new-password"
        form={form}
      />
    </AuthForm>
  );
};

export default RegisterPage;
