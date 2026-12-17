import { refreshAccessToken } from "./authService"
let currentAccessToken:string | null = null;
let refreshPromise: Promise<string> | null = null

export function setAccessToken(token: string | null){
    currentAccessToken = token;
}

async function getNewAccessToken():Promise<string>{
    if(!refreshPromise){
        refreshPromise = refreshAccessToken().then((token) => {
            currentAccessToken = token;
            return token;
        }).finally(()=>{
            refreshPromise = null;
        })
    }
    return refreshPromise
}

export async function apiRequest(url: string, options: RequestInit= {}){
   const makeRequest = (token: string | null) => {
    const headers = new Headers(options.headers);
    if(token){
        headers.set("Authorization",`Bearer ${token}`)
    }
    return fetch(url,{
        ...options,
        headers,
        credentials: "include"
    })
   }
   let response = await makeRequest(currentAccessToken);
   if(response.status != 401){
    return response;
   }
   try{
    const newToken = await getNewAccessToken();
    response = await makeRequest(newToken);
    return response;
   }catch(error){
     currentAccessToken = null;
     throw error
   }
}