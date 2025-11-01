import React, { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = 'http://localhost:5000';
const socket = io(SOCKET_URL);

function App() {
  const [name, setName] = useState('');
  const [inRoom, setInRoom] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.on('chat history', (history) => setMessages(history));
    socket.on('receive message', (msg) => setMessages((prev) => [...prev, msg]));
    return () => {
      socket.off('chat history');
      socket.off('receive message');
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const join = () => {
    if (name.trim()) setInRoom(true);
  };

  const sendMsg = (e) => {
    e.preventDefault();
    if (message.trim()) {
      const msgObj = { sender: name, text: message };
      socket.emit('send message', msgObj);
      setMessage('');
    }
  };

  if (!inRoom) {
    return (
      <div style={{ padding:32 }}>
        <h1>Join Chat</h1>
        <input
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight:8 }}
        />
        <button onClick={join}>Enter</button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 500, margin: "32px auto", border: "1px solid #ddd", borderRadius:8, padding: 24 }}>
      <h2>Realtime Chat Room</h2>
      <div style={{border: '1px solid #ccc', height: 300, overflowY: 'auto', padding: 8, marginBottom:16}}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{margin:4,padding:4,background: msg.sender===name?'#ddf':'#f6f6f6'}}>
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <form onSubmit={sendMsg} style={{display:'flex'}}>
        <input
          style={{flex:1, marginRight:8}}
          value={message}
          onChange={e => setMessage(e.target.value)}
          placeholder="Type message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default App;
