import axios from "axios";

export const apiInstance=axios.create({
    baseURL:'http://localhost:5000',
    withCredentials:true,
    headers:{
    'Content-Type': 'application/json'
    }
})


apiInstance.interceptors.response.use((res)=>res,(err)=>{
    if(
        err.response?.status===401 &&
        typeof window !== "undefined" &&
        window.location.pathname !== "/login" &&
        window.location.pathname !== "/createAcount"
    ){
        window.location.href='/login'
    }
    return Promise.reject(err)
})

