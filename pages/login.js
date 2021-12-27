import Login from '../src/components/Login'
import { useSelector, shallowEqual, useDispatch } from 'react-redux';
import React from 'react';
import Router from 'next/router';
import PromiseAction from '../src/components/Login/actions/promiseAction';

export default function Authenticate(props) {
    const { loggedIn } = useSelector(state => ({
        loggedIn: state.login.loggedIn,
    }), shallowEqual);

    const dispatch = useDispatch();

    React.useEffect(() => {
        dispatch(PromiseAction());
    }, [])
    React.useEffect(() => {
        if (loggedIn === true) {
            Router.push("/");
        }
    }, [loggedIn])
    return <Login />;
}
