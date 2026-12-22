import SidebarLayout from '../../layouts/SidebarLayout'
import React from 'react'
import useRequireLogin from '../../src/hooks/useRequireLogin'
import ManagePermissionForm from '../../src/components/Permissions/manage'
import LoadingComponent from '../../src/components/common/Loading'

export default function Manage (props) {
  const loginStore = useRequireLogin()

  return loginStore.loggedIn === true ? (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <SidebarLayout>
        <ManagePermissionForm />
      </SidebarLayout>
    </div>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
