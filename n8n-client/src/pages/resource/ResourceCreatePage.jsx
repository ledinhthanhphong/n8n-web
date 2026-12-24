import { useNavigate } from "react-router-dom";

import ResourceForm from "../../components/resource/ResourceForm";
import { RESOURCE_INITIAL_VALUES } from "../../configs/constants";
import { ROUTES } from "../../configs/routes";
import { showSuccess } from "../../utils/toast";

import resourceApi from "../../api/resource.api";

const ResourceCreatePage = () => {
  const navigate = useNavigate();

  const handleSubmit = async (payload) => {
    await resourceApi.create(payload);
    showSuccess("Resource created successfully");
    navigate(ROUTES.RESOURCE.LIST);
  };

  return (
    <ResourceForm initialValues={RESOURCE_INITIAL_VALUES} submitLabel="Create resource" onSubmit={handleSubmit} />
  );
};

export default ResourceCreatePage;
