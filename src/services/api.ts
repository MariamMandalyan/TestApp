import axios from "axios";

const API_BASE_URL = "https://k8s.mectest.ru/test-app";
const DEMO_USER_UUID = "550e8400-e29b-41d4-a716-446655440000";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Authorization: `Bearer ${DEMO_USER_UUID}`,
  },
});