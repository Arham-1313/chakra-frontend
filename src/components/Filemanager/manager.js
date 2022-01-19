import React, { Suspense } from 'react'
import { Divider } from 'semantic-ui-react'
import ErrorBoundary from './error-boundary'
import Progress from './progress'
const Loading = () => {
  return <p>Loading ...</p>
}

const Bar = React.lazy(() => import('./bar'))

const GridView = React.lazy(() => import('./grid-view'))

const Manager = () => (
  <React.Fragment>
    <div className='bar-progress-parent'>
      <ErrorBoundary>
        <Suspense fallback={Loading}>
          <Bar />
          <Progress />
        </Suspense>
      </ErrorBoundary>
      <Divider className='divider-margin' clearing />
    </div>

    <div className='view'>
      <ErrorBoundary>
        <Suspense fallback={Loading}>
          <GridView />
        </Suspense>
      </ErrorBoundary>
    </div>
  </React.Fragment>
)

export default Manager
