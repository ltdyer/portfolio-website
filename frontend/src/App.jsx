import { useState } from "react";
import lukeLogo from "./assets/LTDlogo.png";
import profilePic from "./assets/mainPageProfile.jpg";
import "./App.css";
import { Typography, Button } from "@mui/material";
import { CompanyDisplay } from "./CompanyDisplay";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="http://localhost:3000" target="_blank">
          <img src={profilePic} className="logo" alt="Luke logo" />
        </a>
        <a href="http://localhost:3000" target="_blank">
          <img src={lukeLogo} className="logo ltd" alt="LTD logo" />
        </a>
      </div>
      <Typography variant="h2">Welcome to my page!</Typography>
      <div className="card">
        <Typography>Click on my experience to learn more</Typography>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <CompanyDisplay />
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
