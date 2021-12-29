import getUser from "../../../src/utils/getUser";
import LoginActionCreator from "./loginUserAction";
import { PROMISE } from "../../types";

const PromiseAction = (code) => {
    return (dispatch) => {
        const response = dispatch({
            type: PROMISE,
            payload: getUser(code),
        })
        response.payload.then((data) => {
            dispatch(LoginActionCreator(data));
        })
    }
}

export default PromiseAction;
