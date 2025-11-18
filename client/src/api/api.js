import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5001/api", // Backend URL
});

export const getProjects = async () => {
  try {
    const response = await api.get("/projects");
    return response.data;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
};
