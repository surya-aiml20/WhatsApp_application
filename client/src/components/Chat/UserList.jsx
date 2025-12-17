import { useEffect, useState } from "react";
import api from "../../services/api";

const UserList = ({ currentUser, onSelectUser, onLogout }) => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get(`/api/users/${currentUser.id}`);
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users", err);
      }
    };

    fetchUsers();
  }, [currentUser.id]);

  return (
    <div style={styles.list}>
      {/* Header with Logout */}
      <div style={styles.header}>
        <span>{currentUser.name}</span>
        <button onClick={onLogout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>

      {/* Chat users */}
      {users.map((user) => (
        <div
          key={user._id}
          style={styles.user}
          onClick={() => onSelectUser(user)}
        >
          {user.name}
        </div>
      ))}
    </div>
  );
};

const styles = {
  list: {
    width: "250px",
    borderRight: "1px solid #ddd",
    background: "#fff",
    display: "flex",
    flexDirection: "column"
  },
  header: {
    padding: "12px",
    background: "#075e54",
    color: "#fff",
    fontWeight: "bold",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logoutBtn: {
    background: "#ff4d4d",
    border: "none",
    color: "#fff",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "12px"
  },
  user: {
    padding: "12px",
    cursor: "pointer",
    borderBottom: "1px solid #eee"
  }
};

export default UserList;
