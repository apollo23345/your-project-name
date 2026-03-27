import { useState } from 'react';
import logo from './logo.svg'; // Don't forget this line!
import './App.css';
import { database } from './firebase';
import { ref, set } from "firebase/database";

function App() {
  const [text, setText] = useState("");

  // We move the function INSIDE the App so it can be used by the button
function sendMessage() {
    // We change "message" to use the 'text' variable from your input
    set(ref(database, 'test/'), {
      message: text 
    }).then(() => {
      alert("Sent: " + text);
      setText(""); // This clears the input box after sending!
    }).catch((error) => {
      console.error("Error writing to database", error);
    });
  }

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <h1>My Firebase App is Live!</h1>
        
        {/* This is your new button */}
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button 
          onClick={sendMessage} 
          style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
        >
          Send Data to Firebase
        </button>

        <p>Click the button above to test your database!</p>
      </header>
    </div>
  );
}

export default App;