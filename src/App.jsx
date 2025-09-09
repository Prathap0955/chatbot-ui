import { useMemo, useRef, useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import Header from "./components/Header.jsx";
import Messages from "./components/Messages.jsx";
import Composer from "./components/Composer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

// Backend endpoint (your server handles Gemini)
const BACKEND_URL = (import.meta.env.VITE_BACKEND_URL ?? "http://localhost:3000").replace(/\/$/, "");

function App() {
  const [messages, setMessages] = useState([
    { role: "ini", content: "Hi! Ask me anything." },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  // Auto-scroll whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // No auth: nothing to restore

  const canSend = useMemo(() => {
    return Boolean(input.trim() && !isLoading);
  }, [input, isLoading]);

  const canClear = useMemo(() => {
    return (messages?.length ?? 0) > 1 || Boolean(error);
  }, [messages, error]);

  async function handleSend() {

    const userText = input.trim();
    if (!userText) return;
    setError("");
    setInput("");
    setIsLoading(true);

    const nextMessages = [...messages, { role: "user", content: userText }];

    setMessages(nextMessages);
    try {
      const response = await axios.post(
        `${BACKEND_URL}/chat`,
        {
          text: userText, // ✅ only send latest user input
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.status) {
      // console.log('response',response);
      // console.log('response',response.data.replay);
      const content = response?.data?.reply ?? "No response.";
      setMessages((prev) => [...prev, { role: "assistant", content }]);}
    } catch (err) {
      const message =
        err?.response?.data?.error?.message ||
        err?.message ||
        "Something went wrong. Please try again.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleClear() {
    setMessages([{ role: "assistant", content: "Hi! Ask me anything." }]);
    setError("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSend) handleSend();
    }
  }

  return (
    <div className="app">
      <Header onClear={handleClear} canClear={canClear} />

      <div className="app-content">
        <Messages messages={messages} isLoading={isLoading} ref={messagesEndRef} />

        {error && (
          <div className="error" role="alert">
            {error}
          </div>
        )}
      </div>

      <div className="floating-footer">
        <Composer
          input={input}
          setInput={setInput}
          canSend={canSend}
          onSend={handleSend}
          onKeyDown={handleKeyDown}
        />
      </div>

      <ScrollToTop />

      {/* Auth removed */}
    </div>
  );
}

export default App;
