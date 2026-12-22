import ViewComp from '../../src/components/Preview'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import React from 'react'
import BasicLayout from '../../layouts/BasicLayout'
import useRequireLogin from '../../src/hooks/useRequireLogin'
import LoadingComponent from '../../src/components/common/Loading'

export default function Preview (props) {
  const loginStore = useRequireLogin()

  const [pageId, setPid] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const { pid } = router.query
    if (typeof pid !== 'undefined') {
      setPid(pid)
    }
  }, [router])

  return loginStore.loggedIn === true ? (
    <div style={{ position: 'relative', height: '100vh', width: '100vw' }}>
      <BasicLayout>
        {pageId && pageId !== undefined && <ViewComp pageId={pageId} />}
      </BasicLayout>
    </div>
  ) : loginStore.loggedIn === undefined ? (
    <LoadingComponent />
  ) : (
    <div></div>
  )
}
