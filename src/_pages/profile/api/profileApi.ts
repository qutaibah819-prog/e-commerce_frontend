import { apiInstance, User } from "@/shared"

export const updateUser=async(newData:User)=>{
    return apiInstance.put<User>(`/user`,newData)
}

