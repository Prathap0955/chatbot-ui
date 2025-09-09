export default function Composer({ input, setInput, canSend, onSend, onKeyDown }) {
  return (
    <footer  className="composer">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={"Type your message and press Enter"}
        rows={2}
      />
      <button className="send-btn" onClick={onSend} disabled={!canSend} aria-label="Send message">
        <span className="send-label">Send</span>
        <svg className="send-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M3.4 20.6L22 12L3.4 3.4L3 10L15 12L3 14L3.4 20.6Z" fill="currentColor"/>
        </svg>
      </button>
    </footer>
  );
}


