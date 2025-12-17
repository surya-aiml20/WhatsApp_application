import { useEffect, useState } from "react";
import api from "../../services/api";

const ChatWindow = ({ currentUser, selectedUser }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    if (!selectedUser) return;

    const fetchMessages = async () => {
      const res = await api.get(
        `/api/messages/${currentUser.id}/${selectedUser._id}`
      );
      setMessages(res.data);
    };

    fetchMessages();
  }, [currentUser.id, selectedUser]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return;

    const res = await api.post("/api/messages/send", {
      senderId: currentUser.id,
      receiverId: selectedUser._id,
      text: newMessage
    });

    setMessages((prev) => [...prev, res.data]);
    setNewMessage("");
  };

  if (!selectedUser) {
    return <div style={{ padding: 20 }}>Select a chat</div>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        Chat with {selectedUser.name}
      </div>

      <div style={styles.messages}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf:
                msg.sender === currentUser.id
                  ? "flex-end"
                  : "flex-start",
              background:
                msg.sender === currentUser.id
                  ? "#dcf8c6"
                  : "#fff"
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div style={styles.inputBox}>
        <input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message"
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

const styles = {
  container: { flex: 1, display: "flex", flexDirection: "column" },
  header: { padding: 15, background: "#075e54", color: "#fff" },
  messages: { flex: 1, padding: 10, display: "flex", flexDirection: "column" },
  message: { padding: 8, borderRadius: 8, margin: 4, maxWidth: "70%" },
  inputBox: { display: "flex", padding: 10 }
};

export default ChatWindow;
