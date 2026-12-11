import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "https://api.open-meteo.com/v1";
const apiKey = import.meta.env.VITE_API_KEY;

const headers = {
    Accept: "application/json"
};

if (apiKey) {
    headers["X-API-Key"] = apiKey;
}

const apiClient = axios.create({
    baseURL,
    timeout: 10000,
    headers
});

export default apiClient;