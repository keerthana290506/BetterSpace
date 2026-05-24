import UploadRoom from "../components/uploads/UploadRoom";
import RoomAnalysis from "../components/analysis/RoomAnalysis";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-zinc-800">
        <h1 className="text-2xl font-bold text-blue-400">
          BetterSpace AI
        </h1>

        <button className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition">
          Dashboard
        </button>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold leading-tight">
            AI Powered <span className="text-blue-400">Home Renovation</span>
          </h1>

          <p className="text-zinc-400 mt-6 text-lg max-w-2xl mx-auto">
            Upload your room image and get intelligent renovation
            analysis, design suggestions, and estimated costs instantly.
          </p>
        </div>

        {/* Upload Card */}
        <div className="mt-14 bg-zinc-900 border border-zinc-800 rounded-2xl p-8 shadow-xl">
          <UploadRoom />
        </div>

        {/* Analysis */}
        <div className="mt-10">
          <RoomAnalysis />
        </div>
      </section>
    </div>
  );
}