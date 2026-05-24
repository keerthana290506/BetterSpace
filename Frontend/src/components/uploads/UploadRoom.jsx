import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";

export default function UploadRoom() {
  const {
    handleUpload,
    handleAnalyze,
    uploadedImage,
    loading,
  } = useContext(AppContext);

  const [file, setFile] = useState(null);

  const upload = async () => {
    if (!file) return;

    await handleUpload(file);
  };

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-bold mb-6">
        Upload Your Room
      </h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-5 bg-zinc-800 p-3 rounded-lg border border-zinc-700"
      />

      <div className="flex gap-4">
        <button
          onClick={upload}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg font-medium transition"
        >
          Upload Image
        </button>

        <button
          onClick={handleAnalyze}
          disabled={loading || !uploadedImage}
          className="bg-green-500 hover:bg-green-600 px-6 py-3 rounded-lg font-medium transition"
        >
          Analyze Room
        </button>
      </div>

      {uploadedImage && (
        <div className="mt-8">
          <img
            src={`http://localhost:5000${uploadedImage}`}
            alt="Uploaded Room"
            className="w-96 rounded-xl border border-zinc-700 shadow-lg"
          />
        </div>
      )}
    </div>
  );
}