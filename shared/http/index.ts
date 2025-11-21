import axios, { AxiosError } from "axios";

const options = {
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-type": "application/json",
    "Cache-Control": "no-cache",
    Accept: "*/*",
    Pragma: "no-cache",
    Expires: "0",
  },
};

const http = axios.create(options);

http.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    // TODO: handle error
    return Promise.reject(error);
  }
);

export { http };
