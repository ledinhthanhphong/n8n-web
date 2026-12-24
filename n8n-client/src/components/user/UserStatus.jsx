import { USER_STATUS_LABELS } from "../../configs/constants";

const UserStatus = ({ status }) => (
  <span className={`admin-status admin-status--${status}`}>{USER_STATUS_LABELS[status]}</span>
);

export default UserStatus;
