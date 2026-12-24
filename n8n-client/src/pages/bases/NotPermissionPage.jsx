import { ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

import AdminMessage from "../../components/admin/AdminMessage";
import { ROUTES } from "../../configs/routes";

const NotPermissionPage = () => (
  <div className="admin-page admin-page--narrow">
    <section className="admin-card">
      <AdminMessage
        icon={ShieldAlert}
        title="Access denied"
        text="Your account does not have permission to view this page."
      >
        <Link to={ROUTES.HOME} className="admin-btn admin-btn--primary">
          Back to home
        </Link>
      </AdminMessage>
    </section>
  </div>
);

export default NotPermissionPage;
