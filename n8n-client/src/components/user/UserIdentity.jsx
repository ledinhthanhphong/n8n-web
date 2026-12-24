import { Avatar } from "@mui/material";

import { getInitials } from "../../utils/user.util";

const UserIdentity = ({ user, children }) => (
  <div className="admin-identity">
    <Avatar src={user.avatar} alt="" className="admin-identity__avatar">
      {getInitials(user.display_name || user.email)}
    </Avatar>
    <div className="admin-identity__text">
      {children ?? <strong>{user.display_name || "Unnamed user"}</strong>}
      <span>{user.email}</span>
    </div>
  </div>
);

export default UserIdentity;
