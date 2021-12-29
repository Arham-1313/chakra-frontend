import { combineReducers } from 'redux';
import LoginReducer from '../Login/reducers';
const reducers = {
    login: LoginReducer
}

export default combineReducers(reducers)
