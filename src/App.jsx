import React from "react";

import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Routing from "./routes/Routing";

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routing />
      </main>
    </div>
  );
};

export default App;
