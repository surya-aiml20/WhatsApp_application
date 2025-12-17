import { useState } from "react";
import Login from "./components/Auth/Login";
import UserList from "./components/Chat/UserList";
import ChatWindow from "./components/Chat/ChatWindow";

function App() {
  const [user, setUser] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleLogin = (loggedInUser) => {
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setSelectedUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <UserList
        currentUser={user}
        onSelectUser={setSelectedUser}
        onLogout={handleLogout}
      />

      <ChatWindow
        currentUser={user}
        selectedUser={selectedUser}
      />
    </div>
  );
}

export default App;
