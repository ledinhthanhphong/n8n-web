import { useNavigate } from "react-router-dom";

import resourceApi from "../../api/resource.api";
import AdminHeader from "../../components/admin/AdminHeader";
import ResourceForm from "../../components/resource/ResourceForm";
import { RESOURCE_INITIAL_VALUES } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import { showSuccess } from "../../utils/toast";

const ResourceCreatePage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (payload) => {
    await resourceApi.create(payload);
    showSuccess("Resource created successfully");
    navigate(ROUTES.RESOURCE.LIST);
  };

  return (
    <div className="admin-page">
      <AdminHeader title="New resource" />
      <ResourceForm
        initialValues={RESOURCE_INITIAL_VALUES}
        submitLabel="Create resource"
        cancelTo={ROUTES.RESOURCE.LIST}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ResourceCreatePage;
