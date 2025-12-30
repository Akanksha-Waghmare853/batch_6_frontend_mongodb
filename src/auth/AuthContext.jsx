import { createContext, useState, useContext } from "react"
import Cookies from "js-cookie"
import axiosInstance from "../utils/axiosInstance"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null
  )

  const login = async (emailAddress, password) => {
    try {
      const res = await axiosInstance.post("/api/login", {
        emailAddress,
        password,
      })

      if (res.data.status) {
        const userData = { ...res.data.message, token: res.data.token }
        Cookies.set("token", res.data.token)
        Cookies.set("user", JSON.stringify(userData))
        setUser(userData)
        return true
      }
      return false
    } catch (err) {
      console.error(err)
      return false
    }
  }

  const registerUser = async (fullName,emailAddress,mobileNo,department,gender,password
    ) => {
    const res = await axiosInstance.post("/api/register", {fullName,emailAddress,mobileNo,department,gender,password,})
    
    if (res.data.status) {
      const userData = { ...res.data.message, token: res.data.token }
      Cookies.set("token", res.data.token)
      Cookies.set("user", JSON.stringify(userData))
      setUser(userData)
      return true
    }
    return false
  }

  const logout = () => {
    Cookies.remove("token")
    Cookies.remove("user")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, registerUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
