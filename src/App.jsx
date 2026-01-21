import { useState } from 'react'
import './App.css'
import sendPromptAPI from './gemini.js'
import ChatMessage from './ChatMessage.jsx'
import LoadingDots from './loading.jsx'
import { marked } from 'marked'
import { css } from '@emotion/css'

const loadingStyle = css({
  alignSelf: 'center',
})


function App() {
  const [inputValue, setInputValue] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [prompted, setprompted] = useState(false);
  const [loading, setloading] = useState(false);

  const handleChange = (event) => {
      setInputValue(event.target.value); // Update state on change
  };

  const sendPrompt = async () => {
    // check if there is input
    event.target.blur()
    if (!inputValue.trim()) {
      alert("Textarea is empty");
      return
    }
    setChatHistory((prevHistory) => [
      ...prevHistory,
      { sender: "user", message: inputValue },
    ]);
    setInputValue("")

    setprompted(true)
    setloading(true)
    const _value = await sendPromptAPI(inputValue)

    const value = marked.parse(_value)

    setChatHistory((prevHistory) => [
      ...prevHistory,
      { sender: "model", message: value },
    ]);
    setloading(false)
  }

  return (
    <>
      { !prompted &&
        <div className="startPage">
          <img width="250px" src="assets/sti-logo.png" />
          <div>
          <span> STI Ortigas-Cainta AI Chatbot </span>
          <p> ©2025 STI Education Services Group, Inc. All rights reserved </p>
          </div>
        </div>
      }
      <div className={`chatBody ${prompted ? 'hundredvh' : ''}`}>
        {chatHistory.map((chat, index) => (
          (chat.sender == "user")?
          <div key={index} className="chatContainer__message">
            <ChatMessage> {chat.message} </ChatMessage>
          </div>
        :
          <div dangerouslySetInnerHTML={{__html: chat.message}} key={index} className="chatContainer__response">
          </div>
        ))}
      { loading && <LoadingDots/>}
      </div>
      <div className="chatBody footer">
        <div className="chatBox">
          <textarea value={inputValue} onChange={handleChange} autoFocus type="text" id="prompt" placeholder="Ask anything about STI Ortigas-Cainta. . . " />
          <button className="button__submit" onClick={sendPrompt}>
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
