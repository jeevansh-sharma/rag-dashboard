export interface JobData{
    jobId: string
    collectionId: string
    status: string
}

export interface IngestionResponse{
    success: String
    message: String
    data: JobData
}