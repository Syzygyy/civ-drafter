"use client";

import { useState } from "react";
import { BBG_LEADERS, Leader } from "./lib/leaders";

interface Player {
  id: number;
  name: string;
  assignedLeaders: Leader[];
}

export default function Home() {
  const [playerCount, setPlayerCount] = useState(2);
  const [leadersPerPlayer, setLeadersPerPlayer] = useState(1);
  const [leadersPerPlayerInput, setLeadersPerPlayerInput] = useState("1");
  const [bannedLeaderIds, setBannedLeaderIds] = useState<string[]>([]);
  const [leaderSearchQuery, setLeaderSearchQuery] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [assignedLeaders, setAssignedLeaders] = useState<Leader[]>([]);
  const [draftHistory, setDraftHistory] = useState<string[]>([]);
  const [phase, setPhase] = useState<"setup" | "complete">("setup");

  const generateDraft = () => {
    // Validate and clamp leadersPerPlayerInput
    const numValue = Math.max(1, Math.min(10, parseInt(leadersPerPlayerInput) || 1));
    if (numValue !== leadersPerPlayer) {
      setLeadersPerPlayer(numValue);
    }
    
    // Filter out banned leaders
    const availableLeaders = BBG_LEADERS.filter(
      (leader) => !bannedLeaderIds.includes(leader.id)
    );

    // Check if we have enough leaders
    const neededLeaders = playerCount * numValue;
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
      assignedLeaders: selectedLeaders.slice(i * numValue, (i + 1) * numValue),
    }));

    setPlayers(newPlayers);
    setAssignedLeaders(selectedLeaders);
    setLeadersPerPlayer(numValue);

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
    setBannedLeaderIds([]);
    setLeaderSearchQuery("");
    setLeadersPerPlayer(1);
    setLeadersPerPlayerInput("1");
    setPhase("setup");
  };

  const toggleLeaderBan = (leaderId: string) => {
    setBannedLeaderIds((prev) =>
      prev.includes(leaderId) ? prev.filter((id) => id !== leaderId) : [...prev, leaderId]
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
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            const newVal = Math.max(1, leadersPerPlayer - 1);
                            setLeadersPerPlayer(newVal);
                            setLeadersPerPlayerInput(String(newVal));
                          }}
                          className="bg-zinc-700 hover:bg-zinc-600 text-white px-3 py-2 rounded border border-zinc-600"
                        >
                          -
                        </button>
                        <input
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          value={leadersPerPlayerInput}
                          onChange={(e) => {
                            const val = e.target.value;
                            setLeadersPerPlayerInput(val);
                          }}
                          onBlur={(e) => {
                            const num = Math.max(1, Math.min(10, parseInt(e.target.value) || 1));
                            setLeadersPerPlayer(num);
                            setLeadersPerPlayerInput(String(num));
                          }}
                          className="flex-1 bg-zinc-800 border border-zinc-700 rounded px-4 py-2 text-white text-center text-lg font-medium"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const newVal = Math.min(10, leadersPerPlayer + 1);
                            setLeadersPerPlayer(newVal);
                            setLeadersPerPlayerInput(String(newVal));
                          }}
                          className="bg-zinc-700 hover:bg-zinc-600 text-white px-3 py-2 rounded border border-zinc-600"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Leader Bans */}
                <div>
                  <h3 className="text-lg font-medium text-amber-300 mb-3">
                    Banned Leaders ({bannedLeaderIds.length})
                  </h3>
                  <div className="mb-3">
                    <input
                      type="text"
                      placeholder="Search leaders to ban..."
                      value={leaderSearchQuery}
                      onChange={(e) => setLeaderSearchQuery(e.target.value)}
                      className="w-full bg-zinc-800 border border-zinc-700 rounded px-3 py-2 text-white placeholder-zinc-500"
                    />
                  </div>
                  <div className="max-h-64 overflow-y-auto bg-zinc-800 rounded p-3">
                    <div className="grid grid-cols-1 gap-1">
                      {BBG_LEADERS.filter((leader) => {
                        const query = leaderSearchQuery.toLowerCase();
                        return (
                          leader.name.toLowerCase().includes(query) ||
                          leader.civilization.toLowerCase().includes(query) ||
                          (leader.dynasty && leader.dynasty.toLowerCase().includes(query))
                        );
                      }).map((leader) => (
                        <button
                          key={leader.id}
                          onClick={() => toggleLeaderBan(leader.id)}
                          className={`px-3 py-2 rounded text-left text-sm transition ${
                            bannedLeaderIds.includes(leader.id)
                              ? "bg-red-900/50 text-red-300 hover:bg-red-900/70"
                              : "bg-zinc-700 text-zinc-300 hover:bg-zinc-600"
                          }`}
                        >
                          <div className="font-medium">{leader.name}</div>
                          <div className="text-xs text-zinc-400">{leader.civilization}{leader.dynasty ? ` • ${leader.dynasty}` : ""}</div>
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