import SidebarLayout from '../../layouts/SidebarLayout'
import { useRouter } from 'next/router'
import { useSelector } from 'react-redux'
import useRequireLogin from '../../src/hooks/useRequireLogin'
import Home from '../../src/components/Home'
import LoadingComponent from '../../src/components/common/Loading'

export default function HomePage() {
  const router = useRouter()
  const loginStore = useRequireLogin()
  const folders = useSelector(state => state.home.rootNodes)

  return loginStore.loggedIn === true ? (
    <SidebarLayout>
      <Home pid = {router.query.pid}/>
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
