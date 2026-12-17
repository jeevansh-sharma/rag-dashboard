import { apiRequest } from "./apiClient";


export type ProcessingMode = "batch" | "microbatch";
const COLLECTION_API ="http://localhost:3000/middleware/v1/collections/api";

export type CollectionStatus =
  | "created"
  | "uploaded"
  | "queued"
  | "processing"
  | "completed"
  | "failed"
  | "deleting";

export interface Collection {
  id: string;
  name: string;
  description: string | null;
  processingMode: ProcessingMode;
  status: CollectionStatus;
  documentCount: number;
  createdAt: string;
  updatedAt: string;
}

interface CollectionResponse {
  success: boolean;
  message?: string;
  data: {
    collections: Collection[];
    pagination?: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

export const getCollections = async (
): Promise<Collection[]> => {
  const response = await apiRequest(
    `${COLLECTION_API}/list`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
    }
  );

  const result: CollectionResponse = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to fetch collections");
  }

  return result.data.collections;
};



export interface CreateCollectionInput {
  name: string;
  description?: string;
  processingMode: "batch" | "microbatch";
}

export const createCollection = async (
  payload: CreateCollectionInput
) => {
  const response = await apiRequest(`${COLLECTION_API}/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to create collection");
  }

  return result.data;
};

export const deleteCollection = async (collectionId: string) => {
  if(collectionId === "not"){
    throw new Error( "Failed to delete collection cause collection id is not provided");
  }
  const response = await apiRequest(
    `${COLLECTION_API}/${encodeURIComponent(collectionId)}`,
    {
      method: "DELETE",
      credentials: "include",
    }
  );

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to delete collection");
  }

  return result.data;
};

export const updateCollection = async (
  payload: CreateCollectionInput,
  collectionId: string
) => {
  if(collectionId == "not"){
    throw new Error("Failed to update collection collection Id didn't get");
  }
  const response = await apiRequest(`${COLLECTION_API}/${encodeURIComponent(collectionId)}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Failed to update collection");
  }

  return result.data;
};