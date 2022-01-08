import { StyledTypographyDark } from '../../../../styles/typography.module.css'

export const whitelistChildren = [
  'DescriptionCard',
  'ImageDescCard',
  'NumberedCard',
  'QuoteCard',
  'ContactCard',
  'CompleteInfoCard',
  'FacultyCard',
  'IconCard',
  'SpotLightCard',
  'StatsCard',
  'TextCard',
  'ImageCard',
  'ListItem',
  'BulletedListItem',
  'EventItem',
  'TitleBar',
  'PublicationListItem'
]
export const whitelistFirstChild = ['NormalAccordion', 'Item', 'ImageAccordion']

export const getTitle = props => {
  let label = props.labelText
  if (props.labelText === 'Tab') {
    label = props.innerText
  } else if (props.children) {
    if (props.children[0]) {
      if (props.children[0].label === 'TypographyText') {
        label = props.children[0].innerText
      } else if (
        props.children[0].label === 'TitleBar' ||
        props.children[0].label === 'Info'
      ) {
        label = props.children[0].children[0].innerText
      } else if (props.children[0].label === 'Image') {
        if (props.children[1]) {
          if (props.children[1].label === 'TypographyText') {
            label = props.children[1].innerText
          } else if (
            props.children[1].label === 'TitleBar' ||
            props.children[1].label === 'Info'
          ) {
            label = props.children[1].children[0].innerText
          }
        }
      }
    }
  }
  label = label === '' ? props.labelText : label
  return <StyledTypographyDark>{label}</StyledTypographyDark>
}
