import API from "./api";

export const analyzeImage = async (imageUrl) => {
  const res = await API.post("/analyze", {
    imageUrl,
  });

  return res.data;
};