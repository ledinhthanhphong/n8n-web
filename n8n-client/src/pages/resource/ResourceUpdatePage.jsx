import { useCallback, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import ResourceForm from "../../components/resource/ResourceForm";
import { ROUTES } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import { toResourceFormValues } from "../../utils/resource.util";
import { showError, showSuccess } from "../../utils/toast";
import { LoadingPage } from "../bases/LoadingPage";

import resourceApi from "../../api/resource.api";

const ResourceUpdatePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const fetchFormValues = useCallback(async () => {
    const response = await resourceApi.getById(id);
    return toResourceFormValues(response.data);
  }, [id]);
  const { data: initialValues, error, loading } = useAsyncData(fetchFormValues);

  useEffect(() => {
    if (!error) return;
    showError(error.message || "Unable to retrieve resource data");
    navigate(ROUTES.RESOURCE.LIST, { replace: true });
  }, [error, navigate]);

  const handleSubmit = async (payload) => {
    await resourceApi.update(id, payload);
    showSuccess("Resource updated successfully");
    navigate(ROUTES.RESOURCE.LIST);
  };

  if (loading || error) return <LoadingPage />;

  return (
    <ResourceForm key={id} initialValues={initialValues} submitLabel="Update resource" onSubmit={handleSubmit} />
  );
};

export default ResourceUpdatePage;
