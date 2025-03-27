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
      <div className="chatBody footer">
        <div className="chatBox">
          <textarea autoFocus type="text" id="prompt" placeholder="Enter your prompt. . . " />
          <button className="button__submit">
            <svg viewBox="0 0 24 24" width="42" height="42" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="SVGRepo_iconCarrier">
                <path d="M12 8L12 16" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
                <path d="M15 11L12.087 8.08704V8.08704C12.039 8.03897 11.961 8.03897 11.913 8.08704V8.08704L9 11" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
              </g>
            </svg>
          </button>
        </div>
      </div>
    </>
  )
}

export default App
