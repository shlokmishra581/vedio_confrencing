import { useEffect } from "react";
import {useNavigate} from "react-router-dom";

const withAuth = (Component) => {
    const AuthComponent = (props) => {
        const route = useNavigate();

        const isAuthenticated = () => {
            if(localStorage.getItem("token") ){
                return      
            }
            return false;
        }
        useEffect(() => {
            if(!isAuthenticated()){
                route("/auth")
            }
        }, [])
        return <Component {...props} />;
    }
    return AuthComponent;
}

export default withAuth;