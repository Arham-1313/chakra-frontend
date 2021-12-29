import React from 'react'
import PropTypes from 'prop-types'
import Head from 'next/head'
// import { ThemeProvider } from '@material-ui/core/styles';
import '../styles/globals.css'
import { Provider } from 'react-redux'
import { useStore } from '../redux/store'
import CssBaseline from '@material-ui/core/CssBaseline'
import { CookiesProvider } from 'react-cookie'

export default function MyApp (props) {
  const { Component, pageProps } = props
  const store = useStore(pageProps.initialReduxState)

  React.useEffect(() => {
    // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles)
    }
  }, [])

  return (
    <Provider store={store}>
      <Head>
        <title>Content Management System</title>
        <meta
          name='viewport'
          content='minimum-scale=1, initial-scale=1, width=device-width'
        />
      </Head>
      {/* <ThemeProvider theme={theme}> */}
      {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
      <CssBaseline />
      <CookiesProvider>
        <Component {...pageProps} />
      </CookiesProvider>
      {/* </ThemeProvider> */}
    </Provider>
  )
}

MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object.isRequired
}
