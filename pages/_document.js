/* eslint-disable react/jsx-filename-extension */
import React from 'react'
import Document, { Html, Main, NextScript, Head } from 'next/document'
import { ServerStyleSheets } from '@material-ui/core/styles'
import { ServerStyleSheet } from 'styled-components'

export default class MyDocument extends Document {
  render () {
    return (
      <Html>
        <Head>
          <link
            href='https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap'
            rel='stylesheet'
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

// `getInitialProps` belongs to `_document` (instead of `_app`),
// it's compatible with server-side generation (SSG).
MyDocument.getInitialProps = async ctx => {
  // Render app and page and get the context of the page with collected side effects.
  const styledComponentsSheet = new ServerStyleSheet()

  const materialSheets = new ServerStyleSheets()
  const originalRenderPage = ctx.renderPage

  ctx.renderPage = () =>
    originalRenderPage({
      enhanceApp: App => props =>
        styledComponentsSheet.collectStyles(
          materialSheets.collect(<App {...props} />)
        )
    })

  const initialProps = await Document.getInitialProps(ctx)

  return {
    ...initialProps,
    // Styles fragment is rendered after the app and page rendering finish.
    styles: (
      <React.Fragment>
        {initialProps.styles}
        {materialSheets.getStyleElement()}
        {styledComponentsSheet.getStyleElement()}
      </React.Fragment>
    )
  }
}
