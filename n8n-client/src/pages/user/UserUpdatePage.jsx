import { useCallback, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import userApi from "../../api/user.api";
import AdminHeader from "../../components/admin/AdminHeader";
import UserForm from "../../components/user/UserForm";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import { showError, showSuccess } from "../../utils/toast";
import { LoadingPage } from "../bases/LoadingPage";

const UserUpdatePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const listPath = `${ROUTES.USER.LIST}${state?.listSearch ?? ""}`;

  const fetchUser = useCallback(() => userApi.byId(id), [id]);
  const { data: user, error, loading } = useAsyncData(fetchUser);

  useEffect(() => {
    if (!error) return;
    showError(error.message || "Unable to load this user");
    navigate(ROUTES.USER.LIST, { replace: true });
  }, [error, navigate]);

  const handleSubmit = async (values) => {
    await userApi.update(id, values);
    showSuccess("User updated successfully");
    navigate(listPath);
  };

  if (loading || error) return <LoadingPage />;

  return (
    <div className="admin-page admin-page--narrow">
      <AdminHeader title="Edit user" text="Update contact details and account access." />
      <UserForm key={id} user={user} cancelTo={listPath} onSubmit={handleSubmit} />
    </div>
  );
};

export default UserUpdatePage;
