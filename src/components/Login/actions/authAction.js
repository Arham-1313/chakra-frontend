import { CODE_REQUESTED } from "./actionTypes"

export default function AuthCodeCreator(auth) {
    return {
        type: CODE_REQUESTED,
    }
}
