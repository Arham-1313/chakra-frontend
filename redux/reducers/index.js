import { combineReducers } from 'redux';
import LoginReducer from '../../src/components/Login/reducers';
const reducers = {
    login: LoginReducer
}

export default combineReducers(reducers)
