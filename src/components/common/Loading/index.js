import React from 'react'
import Box from '@material-ui/core/Box'
import useStyles from './index.css'
import ChakraLogo from '../../../../public/assets/chakra.png'
import LoadingIllustration from '../../../../public/assets/loadingIllustration.png'
import Image from 'next/legacy/image'
import BasicLayout from '../../../../layouts/BasicLayout'

function LoadingComponent() {
  const styles = useStyles()
  return (
    <BasicLayout>
      <Box className={styles.container}>
        <Box position={'absolute'}>
          <Image src={LoadingIllustration} alt='loading illustration' />
          <div className={styles.chakra}>
            <Image src={ChakraLogo} alt='rotating chakra' />
          </div>
        </Box>
      </Box>
    </BasicLayout>
  )
}
export default LoadingComponent
