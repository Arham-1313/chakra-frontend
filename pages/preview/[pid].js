import Footer from "../../src/components/common/Footer/index";
import Navbar from "../../src/components/common/Navbar";
import ViewComp from "../../src/components/Preview";
import { shallowEqual, useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import CircularProgress from "@material-ui/core/CircularProgress";
import React from "react";
import Router from "next/router";
import BasicLayout from '../../layouts/BasicLayout'

export default function Preview(props) {
  const { auth, loggedIn, login } = useSelector(
    (state) => ({
      auth: state.login.auth,
      loggedIn: state.login.loggedIn,
      login: state.login,
    }),
    shallowEqual
  );

  React.useEffect(() => {}, [login.loggedIn]);

  const dispatch = useDispatch();

  const gotoLogin = () => {
    return auth === false && loggedIn === false;
  };
  const fromAuthForLogin = () => {
    return auth === true && loggedIn === false;
  };

  React.useEffect(() => {
    if (loggedIn === false) {
      console.log(loggedIn, auth);
      Router.push("/login");
    }
  }, []);
  React.useEffect(() => {
    if (gotoLogin()) {
      Router.push("/login");
    }
  }, [loggedIn]);

  if (fromAuthForLogin()) {
    return <CircularProgress color="secondary" />;
  } else {
    const [pageId, setPid] = useState(null);
    const router = useRouter();

    useEffect(() => {
      const { pid } = router.query;
      if (typeof pid !== "undefined") {
        setPid(pid);
      }
    }, [router]);

    useEffect(() => {}, [pageId]);
    return (
      <div style={{ position: "relative", height: "100vh", width: "100vw" }}>
        <BasicLayout>
        {pageId && pageId !== undefined && <ViewComp pageId={pageId} />}
        </BasicLayout>
      </div>
    );
  }
}
