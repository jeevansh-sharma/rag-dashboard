import { DocumentListResponse, DocumentResponse } from "../types/documenTypes";
import { apiRequest } from "./apiClient";

const API_BASE_URL =  "http://localhost:3000";


const DOCUMENT_API =
    `${API_BASE_URL}/middleware/v1/documents/api/collections`;





// 1. Upload document
export const uploadDocumentApi = async (file: File,collectionsId: string) => {
    const formData = new FormData();

    formData.append("document", file);


    const response = await apiRequest(`${DOCUMENT_API}/${encodeURIComponent(collectionsId)}/upload`, {
        method: "POST",
        headers: {
    },
    credentials: "include",
        body: formData
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Document upload failed");
    }

    return result;
};


// 2. List documents
export const listDocumentsApi = async (
    page = 1,
    limit =10,
    collectionsId: string
): Promise<DocumentListResponse> => {
    const response = await apiRequest(
        `${DOCUMENT_API}/${encodeURIComponent(collectionsId)}/list?page=${page}&limit=${limit}`,
        {
            method: "GET",
            headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to fetch documents");
    }

    return result;
};


// 3. Get document by ID
export const getDocumentByIdApi = async (
    documentId: string,
    collectionsId: string,
): Promise<DocumentResponse
> => {
    const response = await apiRequest(
        `${DOCUMENT_API}/${encodeURIComponent(collectionsId)}/documents/${encodeURIComponent(documentId)}`,
        {
            method: "GET",
           headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to fetch document");
    }

    return result;
};

export const deleteDocumentByIdApi = async (
    id: string,
    collectionsId: string,
): Promise<DocumentResponse
> => {
    const response = await apiRequest(
        `${DOCUMENT_API}/${encodeURIComponent(collectionsId)}/documents/${encodeURIComponent(id)}`,
        {
            method: "DELETE",
           headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
        }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete document");
    }

    return result;
};