import { initState } from '../../../../redux/initialState';
import { CODE_REQUESTED, CHECK_LOGIN, PROMISE } from '../actions/actionTypes';

export default function LoginReducer(state = initState, action) {
    switch (action.type) {
        case CODE_REQUESTED:
            return {
                ...state,
                auth: true
            };
        case PROMISE:
            return {
                ...state,
                payload: action.payload
            }
        case CHECK_LOGIN:
            return {
                ...state,
                loggedIn: action.payload.log,
                user: action.payload.user
            };

        default:
            return state;
    }
}
