import { createContext,useContext,useEffect,useReducer, type PropsWithChildren } from "react";
import axios from "axios";
type AuthContextType = {
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const initialState={
    isAuthenticated:false,
    user:null,
    loading:true
}
type AuthState = {
    isAuthenticated:boolean,
    user:{email:string}|null,
    loading:boolean
}
type AuthAction =
  | { type: "LOGIN"; payload: { email: string } }
  | { type: "LOGOUT" }
  | { type: "SET_LOADING"; payload: boolean };
function authReducer(state:AuthState,action:AuthAction):AuthState{
    switch(action.type){
        case "LOGIN": {
            return {
                ...state,
                isAuthenticated:true,
                user:action.payload,loading:false
            }
        };  
        case "LOGOUT": {
            return {
                ...state,
                isAuthenticated:false,
                user:null,
                loading:false
            }
        };
        case "SET_LOADING": {
            return {
                 ...state,
    loading: action.payload,
            }
        }; 
    default:{return state}}
}
export const AuthProvider=({children}:PropsWithChildren)=>{
    const [state,dispatch]=useReducer(authReducer,initialState)
    useEffect(()=>{
axios.get("http://localhost:8000/protected",{withCredentials:true})
.then((res)=>{dispatch({type:"LOGIN",payload:res.data.user})})
.catch(()=>{dispatch({type:"SET_LOADING",payload:false})})
},[]);
return (
    <AuthContext.Provider value={{state,dispatch}}>
        {children}
    </AuthContext.Provider>
)
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
