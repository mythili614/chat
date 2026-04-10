import { useState, useEffect } from "react";

function App() {

  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState([]);

  // Load history
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/history/")
      .then(res => res.json())
      .then(data => setChat(data));
  }, []);

  const sendMessage = async () => {

    let res = await fetch("http://127.0.0.1:8000/api/chat/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ message: msg })
    });

    let data = await res.json();

    setChat([...chat, { user: msg, bot: data.reply }]);
    setMsg("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>

      <h2>AI Chat System</h2>

      <div style={{
        width: "300px",
        margin: "auto",
        border: "1px solid gray",
        padding: "10px",
        height: "300px",
        overflowY: "scroll"
      }}>
        {chat.map((c, i) => (
          <div key={i}>
            <p><b>You:</b> {c.user}</p>
            <p><b>Bot:</b> {c.bot}</p>
          </div>
        ))}
      </div>

      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Type message..."
      />

      <button onClick={sendMessage}>Send</button>

    </div>
  );
}

export default App;