import { useFormik } from "formik";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import userApi from "../../api/user.api";
import AuthForm from "../../components/auth/AuthForm";
import FormPasswordField from "../../components/form/FormPasswordField";
import FormQuoteField from "../../components/form/FormQuoteField";
import { ROUTES } from "../../configs/routes";
import { setUser } from "../../store/slices/user.slice";
import { roleUtils } from "../../utils/auth.util";
import { userLoginSchema } from "../../validation/user.validation";

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { state } = useLocation();

  const form = useFormik({
    initialValues: {
      // Filled in when coming from the register page.
      email: state?.email ?? "",
      password: "",
    },
    validationSchema: userLoginSchema,
    onSubmit: async (values, { setStatus }) => {
      setStatus(null);

      try {
        const { user, access_token } = await userApi.login(values);

        localStorage.setItem("access_token", access_token);
        dispatch(setUser({ user, token: access_token }));
        toast.success("Login successful!");
        navigate(roleUtils.isAdminOrManager(user.role) ? ROUTES.USER.LIST : ROUTES.HOME);
      } catch (error) {
        setStatus(error?.message || "Login failed");
      }
    },
  });

  return (
    <AuthForm
      form={form}
      title="Welcome back"
      text="Log in to pick up where you left off."
      submitLabel="Log in"
      submittingLabel="Logging in..."
      switchText="Don't have an account?"
      switchLabel="Sign up for free"
      switchTo={ROUTES.REGISTER}
    >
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
        placeholder="Enter your password"
        autoComplete="current-password"
        form={form}
      />
    </AuthForm>
  );
};

export default LoginPage;
