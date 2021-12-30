import React from 'react'
import PropTypes from 'prop-types'
import Head from 'next/head'
// import { ThemeProvider } from '@material-ui/core/styles'
import '../styles/globals.css'
import { Provider } from 'react-redux'
import { useStore } from '../redux/store'
import CssBaseline from '@material-ui/core/CssBaseline'
import { CookiesProvider } from 'react-cookie'
import {
  StylesProvider,
  createGenerateClassName
} from '@material-ui/core/styles'
export default function MyApp (props) {
  const { Component, pageProps } = props
  const store = useStore(pageProps.initialReduxState)

  // Next js causes style flicker and disappear on reload
  // To fix this, we cause re-render after hydration.
  // SEE - https://stackoverflow.com/questions/58791674/material-ui-styles-flicker-in-and-disappear  for details :)

  const [key, setKey] = React.useState(0)

  const generateClassName = createGenerateClassName({
    productionPrefix: 'myclasses-'
  })

  React.useEffect(() => {
    setKey(1)
  }, [])

  React.useEffect(() => {
    // Remove the server-side injected CSS.
    const jssStyles = document.querySelector('#jss-server-side')
    if (jssStyles) {
      jssStyles.parentElement.removeChild(jssStyles)
    }
  }, [])

  return (
    <StylesProvider key={key} generateClassName={generateClassName}>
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
    </StylesProvider>
  )
}

MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object.isRequired
}
