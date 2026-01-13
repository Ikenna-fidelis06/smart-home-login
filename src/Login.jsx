import { useEffect, useState } from "react";
import "./Login.css";

export default function Login() {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      const time = now.toLocaleTimeString();
      const date = now.toLocaleDateString(undefined, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      setDateTime(`${time} | ${date}`);
    };

    updateDateTime();
    const interval = setInterval(updateDateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <header>
        SMART HOME LOGIN
        <div id="datetime">{dateTime}</div>
      </header>

      <div className="login-container">
        <div className="user-icon">
          <svg viewBox="0 0 200 200">
            <path d="M 30 90 L 100 30 L 120 45 L 120 40 L 145 40 L 145 65 L 170 85" />
            <path d="M 45 95 L 45 170" />
            <path d="M 155 95 L 155 170" />
            <rect x="75" y="105" width="50" height="85" rx="5" />
            <circle cx="100" cy="185" r="3" />
          </svg>
        </div>

        <div className="input-group">
          <div className="input-wrapper">
            <input type="password" placeholder="Password" />
          </div>
        </div>

        <button className="login-btn">LOGIN</button>
      </div>

      <footer>© 2026 MR FAITH</footer>
    </>
  );
}
