import  { useState } from "react";
import SegmentDrawer from "./components/SegmentDrawer";

export default function MainPage() {
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-8 relative">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h1 className="text-2xl font-semibold mb-6 text-gray-800">
            View Audience
          </h1>
          <button
            onClick={() => setShowDrawer(true)}
            className="px-6 py-2 border-2 border-gray-400 text-gray-700 rounded hover:bg-gray-50 transition-colors"
          >
            Save segment
          </button>
        </div>
      </div>

      <SegmentDrawer open={showDrawer} onClose={() => setShowDrawer(false)} />
    </div>
  );
}
