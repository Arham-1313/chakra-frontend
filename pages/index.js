import SidebarLayout from '../layouts/SidebarLayout'
import { Box } from '@mui/material'
import { shallowEqual, useDispatch, useSelector } from 'react-redux'
import BasicLayout from '../layouts/BasicLayout'
import CircularProgress from '@mui/material/CircularProgress';
import React from 'react';
import Router from 'next/router'
import PromiseAction from '../src/components/Login/actions/promiseAction';

export default function Home(props) {
  const { auth, loggedIn, user } = useSelector(state => ({
    auth: state.login.auth,
    loggedIn: state.login.loggedIn,
    user: state.login.user
  }), shallowEqual);

  const dispatch = useDispatch();

  const gotoLogin = () => {
    return auth === false && loggedIn === false;
  }
  const fromAuthForLogin = () => {
    return auth === true && loggedIn === false;
  }

  const loginUser = () => {
    const queryParams = new URLSearchParams(window.location.search);
    const code = queryParams.get('code');
    dispatch(PromiseAction(code));
  }

  React.useEffect(() => {
    loginUser();

  }, []);
  React.useEffect(() => {
    if (gotoLogin()) {
      Router.push("/login");
    }
  }, [loggedIn]);


  if (fromAuthForLogin()) {
    return <CircularProgress color="secondary" />
  }
  else {
    return (
      <SidebarLayout>
        <Box style={{ background: '#f4f6f9', height: '100%' }}>Homepage</Box>
      </SidebarLayout>
    );
  }
}
