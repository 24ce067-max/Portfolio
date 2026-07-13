import { useState } from 'react';

function Contact() {
  // State 1: Form Input
  const [message, setMessage] = useState('');
  // State 2: Visibility Toggle
  const [showHint, setShowHint] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Contact Me</h2>
     
      {/* Visibility Toggle Element */}
      <button onClick={() => setShowHint(!showHint)}>
        {showHint ? "Hide Help" : "Show Help"}
      </button>
      {showHint && <p style={{ color: "blue" }}>Type your message below to preview it instantly!</p>}

      {/* Controlled Input Element */}
      <div style={{ marginTop: "20px" }}>
        <label>Your Message: </label>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type something..."
        />
      </div>

      {/* Live Preview Display */}
      <p style={{ marginTop: "15px", fontWeight: "bold" }}>
        Live Preview: <span style={{ color: "green" }}>{message || "(Empty)"}</span>
      </p>
    </div>
  );
}
export default Contact;