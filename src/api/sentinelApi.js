// This tells React EXACTLY where your Python server lives
const BASE_URL = "http://localhost:8000";

export const scanDocument = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json();
};

export const downloadMasked = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${BASE_URL}/mask`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Masking failed");
  }
  return response.blob();
};