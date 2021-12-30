import { useState, useEffect } from 'react'
import BasicLayout from '../../layouts/BasicLayout'

import Edit from '../../src/components/Edit'
import { useRouter } from 'next/router'

export default function PageEditForm () {
  const [pageId, setPid] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const { pid } = router.query
    console.log(pid)
    if (typeof pid !== 'undefined') {
      setPid(pid)
    }
  }, [router])

  useEffect(() => {
    console.log(pageId)
  }, [pageId])
  return (
    <BasicLayout>
      {pageId && pageId !== undefined && <Edit pageId={pageId} />}
    </BasicLayout>
  )
}
