import { CHECK_LOGIN } from "../../types"

const LoginActionCreator = (data) => ({
    type: CHECK_LOGIN,
    payload: data
})

export default LoginActionCreator;
