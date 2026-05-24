import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

export default function UploadPreview() {
  const { uploadedImage, handleAnalysis, loading } = useContext(AppContext);

  const startAnalysis = async () => {
    if (!uploadedImage?.imageUrl) {
      alert("No image to analyze");
      return;
    }

    await handleAnalysis(uploadedImage.imageUrl);
  };

  if (!uploadedImage) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Preview</h3>

      <img
        src={uploadedImage.imageUrl}
        alt="uploaded"
        style={{ width: "300px", borderRadius: "10px" }}
      />

      <br />

      <button onClick={startAnalysis} disabled={loading}>
        {loading ? "Analyzing..." : "Start Analysis"}
      </button>
    </div>
  );
}