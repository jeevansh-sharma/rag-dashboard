export interface JobData{
    jobId: String
    collectionId: String
    status: String
}

export interface IngestionResponse{
    success: String
    message: String
    data: JobData
}