import { css } from '@emotion/css'

const chatMessageStyle = css({
  backgroundColor: '#EEEEEE',
  borderRadius: '1.5rem',
  padding: '.625rem 1.25rem',
  marginBottom: '20px',
  maxWidth: '60ch',
})



function ChatMessage({ children }){
  return (
    <div className={chatMessageStyle}>
      {children}
    </div>
  )
}

export default ChatMessage

