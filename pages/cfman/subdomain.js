import { useState } from 'react'
import { useRouter } from 'next/router'
import useRequireLogin from '../../src/hooks/useRequireLogin'
import LoadingComponent from '../../src/components/common/Loading'
import SidebarLayout from '../../layouts/SidebarLayout'
import SubdomainManagement from '../../src/components/Confman/subdomainManagement'

export default function PageEditForm() {
  const router = useRouter()
  const loginStore = useRequireLogin()
  const [errorFetching, setErrorFetching] = useState(false)

  return loginStore.loggedIn === true && loginStore.user.is_conf_admin === true ? (
    <SidebarLayout>
      <SubdomainManagement/>
    </SidebarLayout>
  ) : loginStore.loggedIn === undefined || (loginStore.user && loginStore.user.is_conf_admin === false) ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
