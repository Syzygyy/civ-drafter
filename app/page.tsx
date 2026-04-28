"use client";

import { useState } from "react";
import { BBG_LEADERS, Leader, CIVILIZATIONS } from "./lib/leaders";

interface Player {
  id: number;
  name: string;
  assignedLeaders: Leader[];
}

export default function Home() {
  const [playerCount, setPlayerCount] = useState(2);
  const [leadersPerPlayer, setLeadersPerPlayer] = useState(1);
  const [bannedCivs, setBannedCivs] = useState<string[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [assignedLeaders, setAssignedLeaders] = useState<Leader[]>([]);
  const [draftHistory, setDraftHistory] = useState<string[]>([]);
  const [phase, setPhase] = useState<"setup" | "complete">("setup");

  const generateDraft = () => {
    // Filter out banned civilizations
    const availableLeaders = BBG_LEADERS.filter(
      (leader) => !bannedCivs.includes(leader.civilization)
    );

    // Check if we have enough leaders
    const neededLeaders = playerCount * leadersPerPlayer;
    if (availableLeaders.length < neededLeaders) {
      alert(`Not enough leaders available! Need ${neededLeaders}, but only ${availableLeaders.length} are available after bans.`);
      return;
    }

    // Shuffle and take what we need
    const shuffled = [...availableLeaders].sort(() => Math.random() - 0.5);
    const selectedLeaders = shuffled.slice(0, neededLeaders);

    // Assign leaders to players
    const newPlayers: Player[] = Array.from({ length: playerCount }, (_, i) => ({
      id: i + 1,
      name: `Player ${i + 1}`,
      assignedLeaders: selectedLeaders.slice(i * leadersPerPlayer, (i + 1) * leadersPerPlayer),
    }));

    setPlayers(newPlayers);
    setAssignedLeaders(selectedLeaders);

    // Generate history
    const history = newPlayers.flatMap((player) =>
      player.assignedLeaders.map(
        (leader) => `${player.name} → ${leader.name} (${leader.civilization})${leader.dynasty ? ` [${leader.dynasty}]` : ""}`
      )
    );
    setDraftHistory(history);
    setPhase("complete");
  };

  const resetDraft = () => {
    setPlayers([]);
    setAssignedLeaders([]);
    setDraftHistory([]);
    setBannedCivs([]);
    setPhase("setup");
  };

  const toggleCivBan = (civ: string) => {
    setBannedCivs((prev) =>
      prev.includes(civ) ? prev.filter((c) => c !== civ) : [...prev, civ]
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-amber-400 mb-2">Civ 6 Drafter</h1>
          <p className="text-zinc-400">BBG (Better Balanced Game) Mode</p>
        </div>

        {phase === "setup" ? (
          <>
            {/* Setup Controls */}
            <div className="bg-zinc-900 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold text-white mb-4">Draft Setup</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Player Settings */}
                <div>
                  <h3 className="text-lg font-medium text-amber-300 mb-3">Players</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-zinc-400 mb-2">
                        Number of Players
                      </label>
                      <select
                        value={playerCount}
                        onChange={(e) => setPlayerCount(parseInt(e.target.value))}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white"
                      >
                        {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>
                            {n} Players
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm text-zinc-400 mb-2">
                        Leaders per Player
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={leadersPerPlayer}
                        onChange={(e) => setLeadersPerPlayer(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white"
                      />
                    </div>
                  </div>
                </div>

                {/* Civilization Bans */}
                <div>
                  <h3 className="text-lg font-medium text-amber-300 mb-3">
                    Banned Civilizations ({bannedCivs.length})
                  </h3>
                  <div className="max-h-64 overflow-y-auto bg-zinc-800 rounded p-3">
                    <div className="grid grid-cols-2 gap-2">
                      {CIVILIZATIONS.map((civ) => (
                        <button
                          key={civ}
                          onClick={() => toggleCivBan(civ)}
                          className={`px-3 py-1 rounded text-sm transition ${
                            bannedCivs.includes(civ)
                              ? "bg-red-900/50 text-red-300 hover:bg-red-900/70"
                              : "bg-zinc-700 text-zinc-300 hover:bg-zinc-600"
                          }`}
                        >
                          {civ}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={generateDraft}
                className="w-full mt-6 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded font-semibold transition"
              >
                Generate Draft
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Players Panel */}
            <div className={`grid grid-cols-1 md:grid-cols-${Math.min(playerCount, 3)} gap-4 mb-8`}>
              {players.map((player) => (
                <div key={player.id} className="bg-zinc-900 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-amber-400 mb-3">{player.name}</h3>
                  <div className="space-y-2">
                    {player.assignedLeaders.map((leader, idx) => (
                      <div key={leader.id} className="bg-zinc-800 border border-zinc-700 rounded p-3">
                        <div className="font-semibold text-white">{leader.name}</div>
                        <div className="text-sm text-amber-400">{leader.civilization}</div>
                        {leader.dynasty && (
                          <div className="text-xs text-blue-400 mt-1">{leader.dynasty}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Draft History */}
            <div className="bg-zinc-900 rounded-lg p-4 mb-6">
              <h3 className="text-lg font-semibold text-white mb-3">Draft Results</h3>
              <ul className="space-y-1">
                {draftHistory.map((entry, i) => (
                  <li key={i} className="text-sm text-zinc-300 font-mono">
                    {entry}
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={resetDraft}
              className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded font-semibold transition"
            >
              New Draft
            </button>
          </>
        )}

        {/* Stats */}
        <div className="mt-8 text-center text-zinc-500">
          <p>Total Leaders Available: {BBG_LEADERS.length}</p>
        </div>
      </div>
    </div>
  );
}