import React from 'react'
import AuthCodeCreator from '../src/components/Login/actions/authAction'
import PromiseAction from '../src/components/Login/actions/promiseAction';
import { bindActionCreators } from 'redux';
import Router from 'next/router';
import { connect } from 'react-redux';
import CircularProgress from '@mui/material/CircularProgress';
const Loading = (props) => {

    React.useEffect(() => {
        const queryParams = new URLSearchParams(window.location.search);
        const code = queryParams.get('code');
        console.log(code);
        props.getCode();
        props.login(code);
    }, [])

    React.useEffect(() => {
        if (props.loggedIn === true) {
            Router.push("/");
        }
    }, [props.loggedIn]);

    return <CircularProgress />
}
const mapStateToProps = state => {
    return {
        auth: state.login.auth,
        loggedIn: state.login.loggedIn
    }
}
const mapDispatchToProps = dispatch => {

    return bindActionCreators({ getCode: AuthCodeCreator, login: code => PromiseAction(code) }, dispatch);

}

export default connect(mapStateToProps, mapDispatchToProps)(Loading);