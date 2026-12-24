import { Avatar } from "@mui/material";

import { getInitials } from "../../utils/user.util";

const UserIdentity = ({ user, children }) => (
  <div className="user-identity">
    <Avatar src={user.avatar} alt="" className="user-identity__avatar">
      {getInitials(user.display_name || user.email)}
    </Avatar>
    <div className="user-identity__text">
      {children ?? <strong>{user.display_name || "Unnamed user"}</strong>}
      <span>{user.email}</span>
    </div>
  </div>
);

export default UserIdentity;
