import { createContext, useState } from "react";
import { uploadImage } from "../services/uploadService";
import { analyzeImage } from "../services/analysisService";
import { getEstimate } from "../services/estimateService";

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [estimate, setEstimate] = useState(null);
  const [loading, setLoading] = useState(false);

  // UPLOAD
  const handleUpload = async (file) => {
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const data = await uploadImage(formData);

      setUploadedImage(data.imagePath);

      return data;
    } catch (err) {
      console.log("Upload error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ANALYZE
  const handleAnalyze = async () => {
    setLoading(true);

    try {
      const data = await analyzeImage(uploadedImage);

      setAnalysis(data.analysis);

      return data;
    } catch (err) {
      console.log("Analyze error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ESTIMATE
  const handleEstimate = async () => {
    setLoading(true);

    try {
      const data = await getEstimate(analysis);

      setEstimate(data.estimate);

      return data;
    } catch (err) {
      console.log("Estimate error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppContext.Provider
      value={{
        uploadedImage,
        analysis,
        estimate,
        loading,
        handleUpload,
        handleAnalyze,
        handleEstimate,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};