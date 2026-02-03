import Home from "./Home";

import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email, password);
  };

  return (
    <div className="page">
      {/* LEFT SIDE */}
      <div className="left">
        <div className="left-content">
          <h1>Welcome Back</h1>
          <p>Sign in to continue</p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <form className="form" onSubmit={handleSubmit}>
          <h2>Sign In</h2>

          <div className="field">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
}

export default App;
