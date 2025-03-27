import { useState } from 'react'
import './App.css'
import ChatMessage from './ChatMessage.jsx'

function App() {

  return (
    <>
      <div className="chatBody">
        <div className="chatContainer__message">
          <ChatMessage> awoefiajiwoefj </ChatMessage>
        </div>
        <div className="chatContainer__message">
          <ChatMessage> aoiwefj </ChatMessage>
        </div>
        <div className="chatContainer__message">
          <ChatMessage> aoiwefj </ChatMessage>
        </div>
        <div className="chatContainer__message">
          <ChatMessage> aoiwefj </ChatMessage>
        </div>
        <div className="chatContainer__response">
          <ChatMessage> aoiwefj </ChatMessage>
        </div>
      </div>
    </>
  )
}

export default App
