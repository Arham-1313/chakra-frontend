import React from 'react'
import AuthCodeCreator from '../src/components/Login/actions/authAction'
import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import PromiseAction from '../src/components/Login/actions/promiseAction';
import Router from 'next/router';
import CircularProgress from '@mui/material/CircularProgress';

export default function Loading(props) {
    const { auth, loggedIn } = useSelector(state => ({
        auth: state.login.auth,
        loggedIn: state.login.loggedIn,
    }), shallowEqual);

    const dispatch = useDispatch();

    React.useEffect(() => {
        const queryParams = new URLSearchParams(window.location.search);
        const code = queryParams.get('code');
        dispatch(AuthCodeCreator);
        dispatch(PromiseAction(code));
    }, [])

    React.useEffect(() => {
        if (loggedIn === true) {
            Router.push("/");
        }
    }, [loggedIn]);

    return <CircularProgress />
}
