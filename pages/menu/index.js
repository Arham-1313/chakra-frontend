import SidebarLayout from '../../layouts/SidebarLayout'
import useRequireLogin from '../../src/hooks/useRequireLogin'
import MenuEditor from '../../src/components/MenuEditor'
import LoadingComponent from '../../src/components/common/Loading'

export default function Menu() {
  const loginStore = useRequireLogin()

  return loginStore.loggedIn === true ? (
    <SidebarLayout>
      <MenuEditor />
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
