import { CODE_REQUESTED } from "../../types"

export default function AuthCodeCreator(auth) {
    return {
        type: CODE_REQUESTED,
    }
}
