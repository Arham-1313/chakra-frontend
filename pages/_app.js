import '../styles/globals.css'
import { Provider } from 'react-redux'
import { useStore } from '../redux/store'
import { CookiesProvider } from 'react-cookie'

export default function App ({ Component, pageProps }) {
  const store = useStore(pageProps.initialReduxState)

  return (
    <Provider store={store}>
      <CookiesProvider>
        <Component {...pageProps} />
      </CookiesProvider>
    </Provider>
  )
}
