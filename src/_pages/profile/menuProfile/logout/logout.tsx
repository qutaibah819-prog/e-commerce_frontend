import { Logout } from "@mui/icons-material"
import { useLogoutAction } from "./action/logout"


 
export const LogOut=()=>{
const {submitLogout}=useLogoutAction()
    return(
         <div className="pt-2 mt-2 border-t border-gray-100">
                        <button
                        onClick={submitLogout}
                          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition cursor-pointer"
                        >
                          <Logout className="w-5 h-5 text-red-500" />
                          <span>Logout</span>
                        </button>
                      </div>
    )
}

