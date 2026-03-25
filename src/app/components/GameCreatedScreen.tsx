import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useGame } from "../context/GameContext";
import { Copy, Check, ChevronRight, Users } from "lucide-react";

export function GameCreatedScreen() {
  const navigate = useNavigate();
  const { game } = useGame();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (game.phase !== "playing") {
      navigate("/");
    }
  }, [game.phase, navigate]);

  if (game.phase !== "playing") return null;

  const shareLink = `impostor.game/room/${game.gameId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareLink);
    } catch {
      // fallback — do nothing
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleStart = () => {
    navigate("/game");
  };

  return (
    <div className="min-h-screen bg-[#F5F4EF] flex flex-col px-5 pt-12 pb-10">
      {/* Success header */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-16 h-16 bg-[#DCFCE7] rounded-2xl flex items-center justify-center mb-4">
          <span className="text-3xl">✅</span>
        </div>
        <h1 className="text-[#1A1A2E] mb-1">Game Created!</h1>
        <p className="text-[#6B7280] text-sm">
          Share the link or just pass the phone around
        </p>
      </div>

      <div className="flex flex-col gap-4 flex-1">
        {/* Share link card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-[#F3F4F6]">
            <p className="text-[#9CA3AF] text-xs uppercase tracking-widest">Shareable Link</p>
          </div>
          <div className="px-5 py-4 flex items-center gap-3">
            <div className="flex-1 bg-[#F9FAFB] rounded-xl px-4 py-3">
              <p className="text-[#1A1A2E] text-sm font-mono">{shareLink}</p>
            </div>
            <button
              onClick={handleCopy}
              className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                copied ? "bg-[#DCFCE7]" : "bg-[#EEF2FF]"
              } active:opacity-70`}
            >
              {copied ? (
                <Check size={18} className="text-[#16A34A]" />
              ) : (
                <Copy size={18} className="text-[#6366F1]" />
              )}
            </button>
          </div>
          {copied && (
            <div className="px-5 pb-3">
              <p className="text-[#16A34A] text-xs">Copied to clipboard!</p>
            </div>
          )}
        </div>

        {/* Game info row */}
        <div className="flex gap-3">
          <div className="flex-1 bg-white rounded-2xl px-4 py-3 shadow-sm text-center">
            <p className="text-[#9CA3AF] text-xs">Room ID</p>
            <p className="text-[#1A1A2E] font-mono mt-0.5">{game.gameId}</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl px-4 py-3 shadow-sm text-center">
            <p className="text-[#9CA3AF] text-xs">Category</p>
            <p className="text-[#1A1A2E] text-sm mt-0.5 truncate">{game.category}</p>
          </div>
          <div className="flex-1 bg-white rounded-2xl px-4 py-3 shadow-sm text-center">
            <p className="text-[#9CA3AF] text-xs">Impostor{game.impostorCount > 1 ? "s" : ""}</p>
            <p className="text-[#1A1A2E] mt-0.5">{game.impostorCount}</p>
          </div>
        </div>

        {/* Players list */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-[#F3F4F6] flex items-center gap-2">
            <Users size={14} className="text-[#9CA3AF]" />
            <p className="text-[#9CA3AF] text-xs uppercase tracking-widest">
              Players · {game.players.length}
            </p>
          </div>
          <div className="divide-y divide-[#F3F4F6]">
            {game.players.map((player, i) => (
              <div key={player.id} className="px-5 py-3.5 flex items-center gap-3">
                <div className="w-8 h-8 bg-[#EEF2FF] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-[#6366F1] text-xs" style={{ fontWeight: 600 }}>
                    {i + 1}
                  </span>
                </div>
                <span className="text-[#1A1A2E] text-sm flex-1">{player.name}</span>
                <div className="w-2 h-2 bg-[#D1FAE5] rounded-full" />
              </div>
            ))}
          </div>
        </div>

        {/* Instruction */}
        <div className="bg-[#EEF2FF] rounded-2xl px-4 py-3 flex gap-3 items-center">
          <span className="text-base flex-shrink-0">📱</span>
          <p className="text-[#6366F1] text-sm">
            Pass the phone to each player — they'll tap their name to see their role in secret.
          </p>
        </div>
      </div>

      {/* Start button */}
      <div className="mt-6">
        <button
          onClick={handleStart}
          className="w-full bg-[#1A1A2E] text-white py-4 rounded-2xl text-base font-medium active:opacity-80 flex items-center justify-center gap-2"
        >
          Start Game
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}