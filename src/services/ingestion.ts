import { IngestionResponse } from "../types/ingestionTypes";
import { apiRequest } from "./apiClient";

const API_BASE_URL =  "http://localhost:3000";


const DOCUMENT_API =
    `${API_BASE_URL}/middleware/v1/in/api/collections`;





// 1. Upload document


// 2. List documents
export const startIngestion = async (
   
    collectionsId: string
): Promise<IngestionResponse> => {
    const response = await apiRequest(
        `${DOCUMENT_API}/${encodeURIComponent(collectionsId)}/ingest`,
        {
            method: "POST",
            headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Some issue in starting the ingestion");
    }

    return result;
};


