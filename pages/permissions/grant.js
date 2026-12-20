import SidebarLayout from '../../layouts/SidebarLayout'
import React from 'react'
import useRequireLogin from '../../src/hooks/useRequireLogin'
import GrantPermissionForm from '../../src/components/Permissions/grant'
import LoadingComponent from '../../src/components/common/Loading'

export default function Grant (props) {
  const loginStore = useRequireLogin()

  return loginStore.loggedIn === true ? (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <SidebarLayout>
        <GrantPermissionForm/>
      </SidebarLayout>
    </div>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
