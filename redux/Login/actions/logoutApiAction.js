import axios from "axios";
import LogoutActionCreator from "./logoutUserAction";
import { LOGOUT_USER } from "../../../src/utils/backend_urls";

const LogoutApiAction = () => {
    return (dispatch) => {
        return axios
            .get(`${LOGOUT_USER}`, { withCredentials: true })
            .then(res => {
                dispatch(LogoutActionCreator())
            })
            .catch(err => {
                return null;
            })
    }
}

export default LogoutApiAction;
