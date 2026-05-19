import axios from "axios";

type ApiErrorResponse = {
  message?: string;
};

export const handleApiError = (error: unknown) => {
  if (axios.isAxiosError<ApiErrorResponse>(error) && error.response?.data) {
    throw new Error(error.response.data.message || "Something went wrong.");
  }

  throw new Error("Server connection error");
};
