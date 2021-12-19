import * as React from 'react'

import FullWidthIcon from '../../../public/assets/icons/container-icons/fullwidth.svg'
import HalfWidthIcon from '../../../public/assets/icons/container-icons/halfwidth.svg'
import SixtyFortyIcon from '../../../public/assets/icons/container-icons/sixtyforty.svg'
import FortySixtyIcon from '../../../public/assets/icons/container-icons/fortysixty.svg'
import EightyTwentyIcon from '../../../public/assets/icons/container-icons/eightytwenty.svg'
import TwentyEightyIcon from '../../../public/assets/icons/container-icons/twentyeighty.svg'

export default function ContainerIcon (props) {
  switch (props.container) {
    case 'fullWidthContainer':
      return <FullWidthIcon />
    case 'halfWidthContainer':
      return <HalfWidthIcon />
    case 'fortySixtyContainer':
      return <FortySixtyIcon />
    case 'sixtyFortyContainer':
      return <SixtyFortyIcon />
    case 'twentyEightyContainer':
      return <TwentyEightyIcon />
    case 'eightyTwentyContainer':
      return <EightyTwentyIcon />
    default:
      return <FullWidthIcon />
  }
}

export const containers = {
  fullWidthContainer: 'Full Width Container',
  halfWidthContainer: 'Half Width Container',
  eightyTwentyContainer: 'Eighty Twenty Container',
  twentyEightyContainer: 'Twenty Eighty Container',
  sixtyFortyContainer: 'Sixty Forty Container',
  fortySixtyContainer: 'Forty Sixty Container'
}
