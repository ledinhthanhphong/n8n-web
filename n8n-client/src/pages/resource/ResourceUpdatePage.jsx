import { useCallback, useEffect } from "react";
import { ExternalLink } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import resourceApi from "../../api/resource.api";
import AdminHeader from "../../components/admin/AdminHeader";
import ResourceForm from "../../components/resource/ResourceForm";
import { STATUS } from "../../configs/constants";
import { ROUTES, ROUTES_GEN } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import { toResourceFormValues } from "../../utils/resource.util";
import { showError, showSuccess } from "../../utils/toast";
import { LoadingPage } from "../bases/LoadingPage";

const ResourceUpdatePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const listPath = `${ROUTES.RESOURCE.LIST}${state?.listSearch ?? ""}`;

  const fetchFormValues = useCallback(async () => toResourceFormValues((await resourceApi.getById(id)).data), [id]);
  const { data: initialValues, error, loading } = useAsyncData(fetchFormValues);

  useEffect(() => {
    if (!error) return;
    showError(error.message || "Unable to load this resource");
    navigate(ROUTES.RESOURCE.LIST, { replace: true });
  }, [error, navigate]);

  const handleSubmit = async (payload) => {
    await resourceApi.update(id, payload);
    showSuccess("Resource updated successfully");
    navigate(listPath);
  };

  if (loading || error) return <LoadingPage />;

  return (
    <div className="admin-page">
      <AdminHeader title="Edit resource" text={initialValues.title}>
        {initialValues.status === STATUS.PUBLISHED && (
          <a
            href={ROUTES_GEN.resourceDetail(initialValues.slug)}
            target="_blank"
            rel="noopener noreferrer"
            className="admin-btn"
          >
            <ExternalLink size={16} />
            View page
          </a>
        )}
      </AdminHeader>
      <ResourceForm
        key={id}
        initialValues={initialValues}
        submitLabel="Save changes"
        cancelTo={listPath}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default ResourceUpdatePage;
