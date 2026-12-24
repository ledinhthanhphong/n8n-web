import { useCallback, useEffect, useState } from "react";
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Plus } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";

import ButtonDelete from "../../components/common/ButtonDelete";
import { ButtonEdit } from "../../components/common/ButtonEdit";
import RouteBreadcrumbs from "../../components/common/RouteBreadcrumbs";
import DialogDeleteAlert from "../../components/dialog/DialogDeleteAlert";
import CustomPagination from "../../components/pagination/CustomPagination";
import { ROUTES, ROUTES_GEN } from "../../configs/routes";
import useAsyncData from "../../hooks/useAsyncData";
import { getResourceType } from "../../utils/resource.util";
import { showError, showSuccess } from "../../utils/toast";
import { LoadingPage } from "../bases/LoadingPage";

import resourceApi from "../../api/resource.api";

const ResourceListPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);

  const [deleteId, setDeleteId] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchResources = useCallback(async () => (await resourceApi.list({ page })).data, [page]);
  const { data, error, loading, reload } = useAsyncData(fetchResources);

  const items = data?.items ?? [];
  const pageCount = data?.pagination.total_pages ?? 1;

  useEffect(() => {
    if (error) showError(error.message);
  }, [error]);

  const goToPage = (value) => setSearchParams({ page: String(value) });

  const handleConfirmDelete = async () => {
    try {
      setDeleting(true);
      await resourceApi.remove(deleteId);
      showSuccess("Deleted successfully");

      // Deleting the only row of the last page would leave an empty page behind.
      if (items.length === 1 && page > 1) goToPage(page - 1);
      else reload();
    } catch (deleteError) {
      showError(deleteError?.message || "Delete failed");
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  if (loading && !data) return <LoadingPage />;

  return (
    <div className="resource-admin">
      <div className="resource-admin__header">
        <RouteBreadcrumbs />
        <Button
          variant="contained"
          color="secondary"
          startIcon={<Plus size={20} />}
          onClick={() => navigate(ROUTES.RESOURCE.CREATE)}
        >
          CREATE
        </Button>
      </div>

      <TableContainer component={Paper} className="resource-admin__table" aria-busy={loading}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>TITLE</TableCell>
              <TableCell>TYPE</TableCell>
              <TableCell>STATUS</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item._id} hover>
                <TableCell>{item.title}</TableCell>
                <TableCell>{getResourceType(item.type).label}</TableCell>
                <TableCell className="resource-admin__status">{item.status}</TableCell>
                <TableCell>
                  <div className="resource-admin__actions">
                    <ButtonEdit onClick={() => navigate(ROUTES_GEN.resourceUpdate(item._id))} />
                    <ButtonDelete onClick={() => setDeleteId(item._id)} />
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {items.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No resources yet
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {pageCount > 1 && (
        <CustomPagination page={page} pageCount={pageCount} onChange={(_, value) => goToPage(value)} />
      )}

      <DialogDeleteAlert
        title="Delete resource"
        description="Are you sure you want to delete this resource?"
        open={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
      />
    </div>
  );
};

export default ResourceListPage;
