<<<<<<< Updated upstream
import SidebarLayout from '../layouts/SidebarLayout'
import { Box } from '@mui/material'
import BasicLayout from '../layouts/BasicLayout'

export default function Home () {
  return (
    <SidebarLayout>
      <Box style={{ background: '#f4f6f9', height: '100%' }}>Homepage</Box>
    </SidebarLayout>
  )
=======
import Footer from '../src/components/common/Footer/index'
import Sidebar from '../src/components/common/Sidebar/index'
import CircularProgress from '@mui/material/CircularProgress';
import { connect } from 'react-redux';
import React from 'react';
import Router from 'next/router'
import PromiseAction from '../src/components/Login/actions/promiseAction';
import Navbar from '../src/components/common/Navbar';

function Home(props) {
  const gotoLogin = () => {
    return props.auth === false && props.loggedIn === false;
  }
  const fromAuthForLogin = () => {
    return props.auth === true && props.loggedIn === false;
  }

  const loginUser = () => {
    const queryParams = new URLSearchParams(window.location.search);
    const code = queryParams.get('code');
    props.login(code);
  }
  React.useEffect(() => {
    loginUser();

  }, []);
  React.useEffect(() => {
    if (gotoLogin()) {
      Router.push("/login");
    }
  }, [props.loggedIn]);


  if (fromAuthForLogin()) {
    return <CircularProgress color="secondary" />
  }
  else {
    return (
      <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
        <Navbar />
        <Sidebar />
        <Footer />
      </div>
    );
  }
}
const mapStateToProps = state => {
  return {
    auth: state.login.auth,
    loggedIn: state.login.loggedIn,
    user: state.login.user
  }
>>>>>>> Stashed changes
}
const mapDispatchToProps = dispatch => {
  return {
    login: code => dispatch(PromiseAction(code))
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(Home)
