import Login from '../src/components/Login'
import { connect } from 'react-redux';
import React from 'react';
import Router from 'next/router';
import PromiseAction from '../src/components/Login/actions/promiseAction';

function Authenticate(props) {
    React.useEffect(() => {
        props.login();
    }, [])
    React.useEffect(() => {
        if (props.loggedIn === true) {
            Router.push("/");
        }
    }, [props.loggedIn])
    return <Login />;
}
const mapStateToProps = state => {
    return {
        loggedIn: state.login.loggedIn
    }
}
const mapDispatchToProps = dispatch => {
    return {
        login: code => dispatch(PromiseAction(code))
    }
}
export default connect(mapStateToProps, mapDispatchToProps)(Authenticate);