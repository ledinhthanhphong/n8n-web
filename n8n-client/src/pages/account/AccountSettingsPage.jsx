import { useDispatch, useSelector } from "react-redux";

import userApi from "../../api/user.api";
import AccountPasswordForm from "../../components/account/AccountPasswordForm";
import AccountProfileForm from "../../components/account/AccountProfileForm";
import AdminHeader from "../../components/admin/AdminHeader";
import { setUser } from "../../store/slices/user.slice";
import { showSuccess } from "../../utils/toast";

const AccountSettingsPage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.user);

  const handleProfileSubmit = async (values) => {
    const updatedUser = await userApi.updateProfile(values);
    dispatch(setUser({ user: updatedUser }));
    showSuccess("Profile updated successfully");
  };

  const handlePasswordSubmit = async (values) => {
    await userApi.changePassword(values);
    showSuccess("Password changed successfully");
  };

  return (
    <div className="admin-page admin-page--narrow">
      <AdminHeader title="Account settings" text="Manage your contact details and password." />
      <AccountProfileForm user={user} onSubmit={handleProfileSubmit} />
      <AccountPasswordForm onSubmit={handlePasswordSubmit} />
    </div>
  );
};

export default AccountSettingsPage;
