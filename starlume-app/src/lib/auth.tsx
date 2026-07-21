import{createContext,useContext,useState,useEffect,useCallback,ReactNode}from'react';
import{api,setToken,clearToken}from'./api';

type User={id:number;email:string;display_name:string};
type Ctx={user:User|null;login:(e:string,p:string)=>Promise<void>;register:(e:string,p:string,n:string)=>Promise<void>;logout:()=>void;loading:boolean};
const C=createContext<Ctx>({user:null,login:async()=>{},register:async()=>{},logout:()=>{},loading:true});
export const useAuth=()=>useContext(C);

export function AuthProvider({children}:{children:ReactNode}){
  const[u,setU]=useState<User|null>(null);const[l,setL]=useState(true);
  useEffect(()=>{const t=localStorage.getItem('st_token');if(!t){setL(false);return}
    setToken(t);api.me().then(u=>setU({id:u.id,email:u.email,display_name:u.display_name})).catch(clearToken).finally(()=>setL(false));},[]);
  const login=useCallback(async(e:string,p:string)=>{const d=await api.login(e,p);setToken(d.access_token);setU(d.user)},[]);
  const register=useCallback(async(e:string,p:string,n:string)=>{const d=await api.register(e,p,n);setToken(d.access_token);setU(d.user)},[]);
  const logout=useCallback(()=>{clearToken();setU(null)},[]);
  return<C.Provider value={{user:u,login,register,logout,loading:l}}>{children}</C.Provider>;
}
