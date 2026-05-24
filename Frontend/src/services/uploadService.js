import API from "./api";

export const uploadImage = async (formData) => {
  const res = await API.post("/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return res.data;
};