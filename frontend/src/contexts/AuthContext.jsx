import axios from "axios";
import { createContext, useState } from "react";

export const AuthContext = createContext(null);

const client = axios.create({
    baseURL: "http://localhost:8000/api/v1/users",
});

export const AuthProvider = ({ children }) => {
    const [userdata, setUserData] = useState(null);

    const login = async (username, password) => {
        const { data } = await client.post("/login", { username, password });
        const user = { username, token: data.token };
        setUserData(user);
        return user;
    };

    const register = async (name, username, password) => {
        const { data } = await client.post("/register", { name, username, password });
        return data;
    };

    return (
        <AuthContext.Provider value={{ userdata, setUserData, login, register }}>
            {children}
        </AuthContext.Provider>
    );
};