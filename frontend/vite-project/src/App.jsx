import { useState } from "react";

function App() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [recipients, setRecipients] = useState("");
  const [message, setMessage] = useState("");

  const sendMail = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/send-mail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ subject, body, recipients }),
    });

    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div>
      <h1>Bulk Mail App</h1>

      <form onSubmit={sendMail}>
        <input
          type="text"
          placeholder="Subject"
          onChange={(e) => setSubject(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Email Body"
          onChange={(e) => setBody(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Recipient emails separated by comma"
          onChange={(e) => setRecipients(e.target.value)}
        />

        <br /><br />

        <button type="submit">Send Mail</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default App;