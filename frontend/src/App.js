import React, { useState } from "react";
import "./App.css";
import MainMenu from "./components/MainMenu";
import GameScreen from "./components/GameScreen";
import Leaderboard from "./components/Leaderboard";

function App() {
  const [screen, setScreen] = useState("menu");

  return (
    <div className="App">
      {screen === "menu" && (
        <MainMenu
          onStartGame={() => setScreen("game")}
          onViewLeaderboard={() => setScreen("leaderboard")}
        />
      )}
      {screen === "game" && (
        <GameScreen onBackToMenu={() => setScreen("menu")} />
      )}
      {screen === "leaderboard" && (
        <Leaderboard onBack={() => setScreen("menu")} />
      )}
    </div>
  );
}

export default App;
