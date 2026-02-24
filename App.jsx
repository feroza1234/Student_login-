import { useState, useEffect } from "react";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [count, setCount] = useState(0);
  const [darkTheme, setDarkTheme] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    console.log("Component Loaded");
  }, []);

  const toggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const increaseCount = () => {
    setCount(count + 1);
  };

  const toggleTheme = () => {
    setDarkTheme(!darkTheme);
  };

  const appStyle = {
    backgroundColor: darkTheme ? "#222" : "#f4f4f4",
    color: darkTheme ? "white" : "black",
    minHeight: "100vh",
    padding: "20px",
    textAlign: "center"
  };

  return (
    <div style={appStyle}>
      <h1>Student Interaction Panel</h1>

      <h2>{isLoggedIn ? "User Logged In" : "User Logged Out"}</h2>
      <button onClick={toggleLogin}>
        {isLoggedIn ? "Logout" : "Login"}
      </button>

      <hr />

      <h2>Total Clicks: {count}</h2>
      <button onClick={increaseCount}>Click Me</button>

      <hr />

      <button onClick={toggleTheme}>
        Switch to {darkTheme ? "Light" : "Dark"} Theme
      </button>

      <hr />

      <h2>Feedback</h2>
      <input
        type="text"
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        placeholder="Enter your feedback"
      />
      <p>Live Feedback: {feedback}</p>

    </div>
  );
}

export default App;