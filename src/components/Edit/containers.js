import * as React from 'react'

import FullWidthIcon from '../../../public/assets/icons/container-icons-small/fullwidth.svg'
import HalfWidthIcon from '../../../public/assets/icons/container-icons-small/halfwidth.svg'
import SixtyFortyIcon from '../../../public/assets/icons/container-icons-small/sixtyforty.svg'
import FortySixtyIcon from '../../../public/assets/icons/container-icons-small/fortysixty.svg'
import EightyTwentyIcon from '../../../public/assets/icons/container-icons-small/eightytwenty.svg'
import TwentyEightyIcon from '../../../public/assets/icons/container-icons-small/twentyeighty.svg'

export default function ContainerIcon (props) {
  switch (props.container) {
    case 'FullWidthContainer':
      return <FullWidthIcon />
    case 'HalfWidthContainer':
      return <HalfWidthIcon />
    case 'FortySixtyContainer':
      return <FortySixtyIcon />
    case 'SixtyFortyContainer':
      return <SixtyFortyIcon />
    case 'TwentyEightyContainer':
      return <TwentyEightyIcon />
    case 'EightyTwentyContainer':
      return <EightyTwentyIcon />
    default:
      return <FullWidthIcon />
  }
}

export const containers = {
  FullWidthContainer: 'Full Width Container',
  HalfWidthContainer: 'Half Width Container',
  EightyTwentyContainer: 'Eighty Twenty Container',
  TwentyEightyContainer: 'Twenty Eighty Container',
  SixtyFortyContainer: 'Sixty Forty Container',
  FortySixtyContainer: 'Forty Sixty Container'
}
