import API from "./api";

export const getEstimate = async (analysis) => {
  const res = await API.post("/estimate", {
    analysis,
  });

  return res.data;
};