import * as React from 'react'
import { Box, Divider } from '@material-ui/core'
import useStyles from './CMSComponent.module.css'

import { useSelector } from 'react-redux'
import { getComponentJson, getParentContainer } from './utils'

import { ContainerInfoHeader } from './editFormFields'

import { DescriptionEditForm } from './description'
import { TabEditForm, TabContainerEditForm } from './tabs'
import { LinkEditForm } from './link'
import { ImageEditForm } from './image'
import { IconEditForm } from './icon'
import { MultiButtonEditForm } from './multiButton'
import {
  ListItemEditForm,
  ListEditForm,
  BulletedListEditForm,
  NoticeItemEditForm,
  EventItemEditForm,
  PublicationItemEditForm
} from './list'
import {
  FacultyListEditForm,
  FacultyProfileEditForm,
  AlumniListEditForm,
  StudentListEditForm,
  NoticeListEditForm
} from './dynamicComponents'
import {
  IconCardEditForm,
  ImageCardEditForm,
  SpotlightCardEditForm,
  StatsCardEditForm,
  CompleteInfoCardEditForm,
  NumberedCardEditForm,
  ContactCardEditForm,
  QuoteCardEditForm,
  FacultyCardEditForm,
  DescriptionCardEditForm,
  TextCardEditForm,
  ImageDescCardEditForm
} from './cards'
import { SliderEditForm } from './slider'
import { FlexBoxEditForm } from './flexbox'
import { CarouselEditForm } from './carousel'
import {
  FullWidthContainerEditForm,
  HalfWidthContainerEditForm,
  SixtyFortyContainerEditForm,
  FortySixtyContainerEditForm,
  EightyTwentyContainerEditForm,
  TwentyEightyContainerEditForm,
  FirstContainerEditForm,
  SecondContainerEditForm
} from './containers'
import { TableEditForm } from './table'
import { TitleBarEditForm } from './titlebar'
import {
  NormalAccordionEditForm,
  AccordionItemEditForm,
  ImageAccordionEditForm
} from './accordian'
import { IframeEditForm } from './iframe'
import { ProfilePlaceholderEditForm } from './profilePlaceholder'

function SelectFormType (props) {
  const editStore = useSelector(state => state.edit)
  const [componentData, setComponentData] = React.useState({})

  React.useEffect(() => {
    if (editStore.isLoaded === true) {
      if (editStore.activeComponentId) {
        setComponentData(
          getComponentJson(
            editStore.pageJson,
            editStore.activeComponentId.toString()
          )
        )
      }
    }
  }, [editStore.activeComponentId, editStore.pageJson])

  if (componentData && Object.keys(componentData).length !== 0) {
    switch (componentData.label) {
      case 'Tab':
        return <TabEditForm pageId={props.pageId} data={componentData} />
      case 'FlexBox':
        return <FlexBoxEditForm pageId={props.pageId} data={componentData} />
      case 'TabContainer':
        return (
          <TabContainerEditForm pageId={props.pageId} data={componentData} />
        )
      case 'Description':
        return (
          <DescriptionEditForm data={componentData} pageId={props.pageId} />
        )
      case 'ArrowLink':
        return (
          <LinkEditForm
            data={componentData}
            pageId={props.pageId}
            type='arrow_link'
          />
        )
      case 'TextLink':
        return (
          <LinkEditForm
            data={componentData}
            pageId={props.pageId}
            type='text_link'
          />
        )
      case 'Button':
        return (
          <LinkEditForm
            data={componentData}
            pageId={props.pageId}
            type='button_link'
          />
        )
      case 'Image':
        return (
          <ImageEditForm
            pageId={props.pageId}
            data={componentData}
            type='Image'
          />
        )
      case 'FluidImage':
        return (
          <ImageEditForm
            pageId={props.pageId}
            data={componentData}
            type='FluidImage'
          />
        )
      case 'Icon':
        return <IconEditForm pageId={props.pageId} data={componentData} />
      case 'IconCard':
        return <IconCardEditForm pageId={props.pageId} data={componentData} />
      case 'ImageCard':
        return <ImageCardEditForm pageId={props.pageId} data={componentData} />
      case 'ImageDescCard':
        return (
          <ImageDescCardEditForm pageId={props.pageId} data={componentData} />
        )
      case 'SpotlightCard':
        return (
          <SpotlightCardEditForm pageId={props.pageId} data={componentData} />
        )
      case 'CompleteInfoCard':
        return (
          <CompleteInfoCardEditForm
            pageId={props.pageId}
            data={componentData}
          />
        )

      case 'StatsCard':
        return <StatsCardEditForm pageId={props.pageId} data={componentData} />
      case 'NumberedCard':
        return (
          <NumberedCardEditForm pageId={props.pageId} data={componentData} />
        )
      case 'ContactCard':
        return (
          <ContactCardEditForm pageId={props.pageId} data={componentData} />
        )
      case 'QuoteCard':
        return <QuoteCardEditForm pageId={props.pageId} data={componentData} />
      case 'FacultyCard':
        return (
          <FacultyCardEditForm pageId={props.pageId} data={componentData} />
        )
      case 'DescriptionCard':
        return (
          <DescriptionCardEditForm pageId={props.pageId} data={componentData} />
        )
      case 'TextCard':
        return <TextCardEditForm pageId={props.pageId} data={componentData} />
      case 'BasicList':
        return <ListEditForm pageId={props.pageId} data={componentData} />
      case 'BlueBasicList':
        return <ListEditForm pageId={props.pageId} data={componentData} />
      case 'BulletedList':
        return (
          <BulletedListEditForm pageId={props.pageId} data={componentData} />
        )
      case 'BulletedListItem':
      case 'ListItem':
        return <ListItemEditForm pageId={props.pageId} data={componentData} />
      case 'NoticeItem':
        return <NoticeItemEditForm pageId={props.pageId} data={componentData} />
      case 'EventItem':
        return <EventItemEditForm pageId={props.pageId} data={componentData} />
      case 'PublicationListItem':
        return (
          <PublicationItemEditForm pageId={props.pageId} data={componentData} />
        )

      case 'Slider':
        return <SliderEditForm pageId={props.pageId} data={componentData} />
      case 'Carousel':
        return <CarouselEditForm pageId={props.pageId} data={componentData} />
      case 'Table':
        return <TableEditForm pageId={props.pageId} data={componentData} />
      case 'NormalAccordion':
        return (
          <NormalAccordionEditForm pageId={props.pageId} data={componentData} />
        )
      case 'ImageAccordion':
        return (
          <ImageAccordionEditForm pageId={props.pageId} data={componentData} />
        )
      case 'Item':
        return (
          <AccordionItemEditForm pageId={props.pageId} data={componentData} />
        )
      case 'FullWidthContainer':
        return (
          <FullWidthContainerEditForm
            pageId={props.pageId}
            data={componentData}
          />
        )
      case 'HalfWidthContainer':
        return (
          <HalfWidthContainerEditForm
            pageId={props.pageId}
            data={componentData}
          />
        )
      case 'SixtyFortyContainer':
        return (
          <SixtyFortyContainerEditForm
            pageId={props.pageId}
            data={componentData}
          />
        )
      case 'FortySixtyContainer':
        return (
          <FortySixtyContainerEditForm
            pageId={props.pageId}
            data={componentData}
          />
        )
      case 'EightyTwentyContainer':
        return (
          <EightyTwentyContainerEditForm
            pageId={props.pageId}
            data={componentData}
          />
        )
      case 'TwentyEightyContainer':
        return (
          <TwentyEightyContainerEditForm
            pageId={props.pageId}
            data={componentData}
          />
        )
      case 'FirstContainer':
        return (
          <FirstContainerEditForm pageId={props.pageId} data={componentData} />
        )
      case 'SecondContainer':
        return (
          <SecondContainerEditForm pageId={props.pageId} data={componentData} />
        )
      case 'TitleBar':
        return <TitleBarEditForm pageId={props.pageId} data={componentData} />
      case 'Iframe':
        return <IframeEditForm pageId={props.pageId} data={componentData} />
      case 'ProfilePlaceholder':
        return (
          <ProfilePlaceholderEditForm
            pageId={props.pageId}
            data={componentData}
          />
        )
      case 'FacultyList':
        return (
          <FacultyListEditForm
          pageId={props.pageId}
          data={componentData}
          />
        )
      case 'FacultyProfile':
        return (
          <FacultyProfileEditForm
          pageId={props.pageId}
          data={componentData}
          />
        )
      case 'AlumniList':
        return (
          <AlumniListEditForm
          pageId={props.pageId}
          data={componentData}
          />
        )
      case 'StudentList':
        return (
          <StudentListEditForm
          pageId={props.pageId}
          data={componentData}
          />
        )
      case 'NoticeList': 
        return (
          <NoticeListEditForm
          pageId={props.pageId}
          data={componentData}
          />
        )
      case 'MultiButton':
        return (
          <MultiButtonEditForm
          pageId={props.pageId}
          data={componentData}
          />
        )
      default:
        return <></>
    }
  } else {
    // Correct this to return correct loaded screen
    return <></>
  }
}

export default function EditForm (props) {
  const editStore = useSelector(state => state.edit)
  const classes = useStyles()
  // const containerType = 'HalfWidthContainer' // Will come from props
  const [containerType, setContainerType] = React.useState('FullWidthContainer')
  React.useEffect(() => {
    setContainerType(
      getParentContainer(editStore.activeComponentId, editStore.pageJson)
    )
  }, [editStore])
  return (
    // <div>
    <Box fullWidth className={classes.editBox}>
      <Box className={classes.innerBox}>
        <ContainerInfoHeader containerType={containerType} />
      </Box>
      <Divider className={classes.divider} variant='middle' />
      <Box className={classes.innerBoxForm}>
        <SelectFormType pageId={props.pageId} />
      </Box>
    </Box>
    // </div>
  )
}
