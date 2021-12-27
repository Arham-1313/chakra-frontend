import { CHECK_LOGIN } from "./actionTypes"

const LoginActionCreator = (data) => ({
    type: CHECK_LOGIN,
    payload: data
})

export default LoginActionCreator;
