import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

export default function RoomAnalysis() {
  const {
    analysis,
    estimate,
    handleEstimate,
    loading,
  } = useContext(AppContext);

  if (!analysis) return null;

  return (
    <div className="grid gap-8">
      
      {/* Analysis Card */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-6 text-blue-400">
          AI Room Analysis
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-zinc-800 p-5 rounded-xl">
            <p className="text-zinc-400">Room Type</p>
            <h3 className="text-2xl font-bold">
              {analysis.roomType}
            </h3>
          </div>

          <div className="bg-zinc-800 p-5 rounded-xl">
            <p className="text-zinc-400">Condition</p>
            <h3 className="text-2xl font-bold">
              {analysis.condition}
            </h3>
          </div>

          <div className="bg-zinc-800 p-5 rounded-xl">
            <p className="text-zinc-400">Wall Damage</p>
            <h3 className="text-2xl font-bold">
              {analysis.wallDamage}
            </h3>
          </div>

          <div className="bg-zinc-800 p-5 rounded-xl">
            <p className="text-zinc-400">Brightness</p>
            <h3 className="text-2xl font-bold">
              {analysis.brightness}
            </h3>
          </div>
        </div>

        <button
          onClick={handleEstimate}
          disabled={loading}
          className="mt-8 bg-purple-500 hover:bg-purple-600 px-6 py-3 rounded-lg font-medium transition"
        >
          Generate Cost Estimate
        </button>
      </div>

      {/* Estimate Card */}
      {estimate && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8">
          <h2 className="text-3xl font-bold mb-6 text-green-400">
            Renovation Estimate
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-zinc-800 p-5 rounded-xl">
              <p className="text-zinc-400">Paint Cost</p>
              <h3 className="text-2xl font-bold">
                ₹ {estimate.paintCost}
              </h3>
            </div>

            <div className="bg-zinc-800 p-5 rounded-xl">
              <p className="text-zinc-400">Furniture Cost</p>
              <h3 className="text-2xl font-bold">
                ₹ {estimate.furnitureCost}
              </h3>
            </div>

            <div className="bg-zinc-800 p-5 rounded-xl border border-green-500">
              <p className="text-zinc-400">Total</p>
              <h3 className="text-3xl font-bold text-green-400">
                ₹ {estimate.total}
              </h3>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}