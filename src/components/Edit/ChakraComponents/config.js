export const components = {
  FullWidthContainer: {
    dummy_json: { label: 'FullWidthContainer', innerText: '' },
    active: [
      'Cards',
      'DescriptionCard',
      'DescriptionCardContainer',
      'ImageDescriptionBox',
      'Slider',
      'FlexBox',
      'Lists',
      'BasicList',
      'BlueBasicList',
      'BulletedList',
      'PublicationList',
      'NumberedList',
      'Tabs',
      'PrimaryTab',
      'SecondaryTab',
      'Description',
      'Links',
      'ArrowLink',
      'TextLink',
      'MultiButton',
      'Carousel',
      'TitleBar',
      'PageTitleBox',
      'Table',
      'Accordion',
      'NormalAccordion',
      'ImageAccordion',
      'ImageDescCard',
      'FacultyList',
      'AlumniList',
      'StudentList',
      'NoticeList',
      'Gallery',
      'Image'
    ],
    optional_fields: {
      background: [
        { value: 'white', key: 'white', label: 'White' },
        {
          value: 'gradient-blue',
          key: 'gradient-blue',
          label: 'Gradient Blue'
        },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ]
    }
  },
  FirstContainer: {
    dummy_json: { label: 'FirstContainer', innerText: '' },
    optional_fields: {
      background: [
        { value: 'white', key: 'white', label: 'White' },
        {
          value: 'gradient-blue',
          key: 'gradient-blue',
          label: 'Gradient Blue'
        },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      alignment: [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ]
    },
    halfwidth: [
      'TitleBar',
      'Cards',
      'NumberedCard',
      'NumberedCardContainer',
      'QuoteCard',
      'Slider',
      'FlexBox',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Description',
      'Links',
      'ArrowLink',
      'TextLink',
      'MultiButton',
      'NumberedList',
      'NoticeList',
      'Image'
    ],
    sixtyforty: [
      'TitleBar',
      'Slider',
      'Iframe',
      'Description',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'NumberedList',
      'FlexBox',
      'Image',
      'Links',
      'ArrowLink',
      'TextLink',
      'MultiButton',
      'Button'
    ],
    fortysixty: [
      'TitleBar',
      'Iframe',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Description',
      'Links',
      'ArrowLink',
      'TextLink',
      'MultiButton',
      'Button',
      'Image'
    ],
    eightytwenty: [
      'TitleBar',
      'FlexBox',
      'Description',
      'NumberedList',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Table'
    ],
    twentyeighty: ['Cards', 'ContactCard', 'Image']
  },
  SecondContainer: {
    dummy_json: { label: 'SecondContainer', innerText: '' },
    optional_fields: {
      background: [
        { value: 'white', key: 'white', label: 'White' },
        {
          value: 'gradient-blue',
          key: 'gradient-blue',
          label: 'Gradient Blue'
        },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      alignment: [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ]
    },
    halfwidth: [
      'TitleBar',
      'Cards',
      'NumberedCard',
      'NumberedCardContainer',
      'QuoteCard',
      'Slider',
      'FlexBox',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Description',
      'Links',
      'ArrowLink',
      'TextLink',
      'TextCard',
      'MultiButton',
      'Button',
      'NumberedList',
      'NoticeList',
      'Image'
    ],
    sixtyforty: [
      'TitleBar',
      'Iframe',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Description',
      'Links',
      'ArrowLink',
      'TextLink',
      'Image',
      'MultiButton'
    ],
    fortysixty: [
      'TitleBar',
      'Slider',
      'Iframe',
      'Description',
      'DescriptionCard',
      'DescriptionCardContainer',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'NumberedList',
      'FlexBox',
      'Image'
    ],
    eightytwenty: ['Cards', 'ContactCard', 'Image'],
    twentyeighty: [
      'TitleBar',
      'FlexBox',
      'Description',
      'NumberedList',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Table'
    ]
  },
  HalfWidthContainer: {
    dummy_json: {
      label: 'HalfWidthContainer',
      innerText: '',
      children: [
        {
          label: 'FirstContainer',
          innerText: '',
          activeKeyword: 'halfwidth',
          'vertical-alignment': 'center'
        },
        {
          label: 'SecondContainer',
          innerText: '',
          activeKeyword: 'halfwidth',
          'vertical-alignment': 'center'
        }
      ]
    },
    active: [
      'TitleBar',
      'Cards',
      'NumberedCard',
      'NumberedCardContainer',
      'QuoteCard',
      'Slider',
      'FlexBox',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Description',
      'Links',
      'ArrowLink',
      'TextLink',

      'MultiButton'
    ],
    optional_fields: {
      'first-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'first-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ],
      'second-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'second-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ]
    }
  },
  FortySixtyContainer: {
    dummy_json: {
      label: 'FortySixtyContainer',
      innerText: '',
      children: [
        {
          label: 'FirstContainer',
          innerText: '',
          activeKeyword: 'fortysixty',
          'vertical-alignment': 'center'
        },
        {
          label: 'SecondContainer',
          innerText: '',
          activeKeyword: 'fortysixty',
          'vertical-alignment': 'center'
        }
      ]
    },
    active_first: [
      'TitleBar',
      'Iframe',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Description',
      'Links',
      'ArrowLink',
      'TextLink',

      'MultiButton'
    ],
    active_second: [
      'TitleBar',
      'Slider',
      'Iframe',
      'Description',
      'DescriptionCard',
      'DescriptionCardContainer'
    ],
    optional_fields: {
      'first-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'first-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ],
      'second-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'second-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ]
    }
  },
  SixtyFortyContainer: {
    dummy_json: {
      label: 'SixtyFortyContainer',
      innerText: '',
      children: [
        {
          label: 'FirstContainer',
          innerText: '',
          activeKeyword: 'sixtyforty',
          'vertical-alignment': 'center'
        },
        {
          label: 'SecondContainer',
          innerText: '',
          activeKeyword: 'sixtyforty',
          'vertical-alignment': 'center'
        }
      ]
    },
    active_second: [
      'TitleBar',
      'Iframe',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'Description',
      'Links',
      'ArrowLink',
      'TextLink',

      'MultiButton'
    ],
    active_first: [
      'TitleBar',
      'Slider',
      'Iframe',
      'Description',
      'DescriptionCard',
      'DescriptionCardContainer'
    ],
    optional_fields: {
      'first-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'first-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ],
      'second-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'second-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ]
    }
  },
  EightyTwentyContainer: {
    dummy_json: {
      label: 'EightyTwentyContainer',
      innerText: '',
      children: [
        {
          label: 'FirstContainer',
          innerText: '',
          activeKeyword: 'eightytwenty',
          'vertical-alignment': 'center'
        },
        {
          label: 'SecondContainer',
          innerText: '',
          activeKeyword: 'eightytwenty',
          'vertical-alignment': 'center'
        }
      ]
    },
    active_first: ['TitleBar', 'FlexBox', 'Description'],
    active_second: ['Cards', 'ContactCard', 'Image'],
    optional_fields: {
      'first-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'first-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ],
      'second-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'second-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ]
    }
  },
  TwentyEightyContainer: {
    dummy_json: {
      label: 'TwentyEightyContainer',
      innerText: '',
      children: [
        {
          label: 'FirstContainer',
          innerText: '',
          activeKeyword: 'twentyeighty',
          'vertical-alignment': 'center'
        },
        {
          label: 'SecondContainer',
          innerText: '',
          activeKeyword: 'twentyeighty',
          'vertical-alignment': 'center'
        }
      ]
    },
    active_second: ['TitleBar', 'FlexBox', 'Description'],
    active_first: ['Cards', 'ContactCard', 'Image'],
    optional_fields: {
      'first-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'first-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ],
      'second-background': [
        { value: 'white', key: 'white', label: 'White' },
        { value: 'light-blue', key: 'light-blue', label: 'Light Blue' },
        { value: 'blue-grey', key: 'blue-grey', label: 'Blue Grey' },
        { value: 'light-grey', key: 'light-grey', label: 'Light Grey' }
      ],
      'second-alignment': [
        { value: 'flex-start', key: 'top', label: 'Top' },
        { value: 'center', key: 'center', label: 'Center' },
        { value: 'flex-end', key: 'bottom', label: 'Bottom' }
      ]
    }
  },
  Description: {
    dummy_json: {
      label: 'Description',
      innerText: ''
    },
    optional_fields: {
      alignment: [
        { value: 'left', key: 'left', label: 'left' },
        { value: 'right', key: 'right', label: 'right' },
        { value: 'center', key: 'center', label: 'center' },
        {
          value: 'justify',
          key: 'justify',
          label: 'justify-content'
        }
      ],
      text_style: [
        { value: 'bold', key: 'bold', label: 'bold' },
        { value: 'italic', key: 'italic', label: 'italic' }
      ]
    }
  },
  Cards: {
    types: {
      CompleteInfoCard: {
        dummy_json: {
          label: 'CompleteInfoCard',
          children: [
            {
              label: 'Icon',
              'data-icon': 'research',
              'data-icon-size': '32px'
            },
            {
              label: 'Info',
              children: [
                {
                  label: 'ArrowLink',
                  innerText: 'READ MORE',
                  link: '#'
                },
                {
                  label: 'TypographyText',
                  innerText: '',
                  type: 'one-liner-captions'
                }
              ]
            },
            {
              label: 'TypographyText',
              innerText: '',
              type: 'intro-text',
              alignment: 'justify'
            }
          ]
        }
      },
      ContactCard: {
        dummy_json: {
          label: 'ContactCard',
          innerText: '',
          children: [
            {
              label: 'TypographyText',
              innerText: 'CONTACT US',
              type: 'section-heading'
            },
            { label: 'TypographyText', innerText: '', type: 'intro-text' },
            { label: 'TypographyText', innerText: '', type: 'intro-text' },
            {
              label: 'Icon',
              innerText: '',
              'data-icon': 'phone'
            },
            { label: 'TypographyText', innerText: '', type: 'intro-text' },
            {
              label: 'Icon',
              innerText: '',
              'data-icon': 'email'
            },
            { label: 'TypographyText', innerText: '', type: 'intro-text' },
            {
              label: 'SocialIconContainer',
              innerText: '',
              children: [
                {
                  label: 'SocialIcon',
                  innerText: '',
                  link: '#',
                  type: 'facebook_icon'
                },
                {
                  label: 'SocialIcon',
                  innerText: '',
                  link: '#',
                  type: 'youtube_icon'
                },
                {
                  label: 'SocialIcon',
                  innerText: '',
                  link: '#',
                  type: 'instagram_icon'
                },
                {
                  label: 'SocialIcon',
                  innerText: '',
                  link: '#',
                  type: 'linkedin_icon'
                },
                {
                  label: 'SocialIcon',
                  innerText: '',
                  link: '#',
                  type: 'twitter_icon'
                },
                {
                  label: 'SocialIcon',
                  innerText: '',
                  link: '#',
                  type: 'web_icon'
                },
                {
                  label: 'SocialIcon',
                  innerText: '',
                  link: '#',
                  type: 'telegram_icon'
                }
              ]
            }
          ]
        }
      },
      DescriptionCard: {
        dummy_json: {
          label: 'DescriptionCardContainer',
          innerText: '',
          children: [
            {
              label: 'DescriptionCard',
              innerText: '',
              children: [
                {
                  label: 'TypographyText',
                  innerText: 'Section Heading',
                  type: 'section-heading'
                },
                {
                  label: 'Description',
                  innerText: 'Description',
                  'justify-content': 'center'
                },
                { label: 'ArrowLink', innerText: 'READ MORE', link: '#' }
              ]
            }
          ]
        }
      },
      FacultyCard: {
        dummy_json: {
          label: 'FacultyCard',
          innerText: '\n    ',
          children: [
            { label: 'Image', innerText: '', src: 'some_src' },
            {
              label: 'Info',
              innerText: '\n        ',
              children: [
                { label: 'TypographyText', innerText: '', type: 'intro-text' },
                { label: 'TypographyText', innerText: '', type: 'intro-text' },
                {
                  label: 'Icon',
                  innerText: '',
                  'data-icon': 'email'
                },
                { label: 'TypographyText', innerText: '', type: 'intro-text' },
                {
                  label: 'Icon',
                  innerText: '',
                  'data-icon': 'location'
                },
                { label: 'TypographyText', innerText: '', type: 'intro-text' },
                {
                  label: 'Icon',
                  innerText: '',
                  'data-icon': 'phone'
                },
                { label: 'TypographyText', innerText: '', type: 'intro-text' }
              ]
            },
            { label: 'Description', innerText: 'Description' },
            { label: 'TextLink', innerText: 'READ MORE', link: '#' }
          ]
        }
      },
      QuoteCard: {
        dummy_json: {
          label: 'QuoteCard',
          innerText: '\n    ',
          children: [
            { label: 'Description', innerText: '' },
            { label: 'TextLink', innerText: 'READ MORE ', link: '#' },
            {
              label: 'Icon',
              innerText: '',
              'data-icon': 'downward_polygon'
            },
            { label: 'Image', innerText: '', src: 'some_src' },
            {
              label: 'Info',
              innerText: '\n        ',
              children: [
                { label: 'TypographyText', innerText: '', type: 'sub-heading' },
                {
                  label: 'TypographyText',
                  innerText: '',
                  type: 'one-liner-captions'
                }
              ]
            }
          ]
        }
      },

      IconCard: {
        dummy_json: {
          label: 'IconCard',
          innerText: '',
          children: [
            {
              label: 'Icon',
              innerText: '',
              'data-icon': 'research',
              'data-icon-size': '32px'
            },
            { label: 'TypographyText', innerText: '', type: 'intro-text' }
          ]
        }
      },

      ImageCard: {
        dummy_json: {
          label: 'ImageCard',
          innerText: '',
          children: [
            { label: 'Image', innerText: '', src: '#' },
            {
              label: 'Content',
              innerText: '',
              children: [
                { label: 'TypographyText', innerText: '', type: 'sub-heading' },
                { label: 'TypographyText', innerText: '', type: 'intro-text', alignment: 'justify' },
                { label: 'Button', innerText: '', link: '#' }
              ]
            }
          ]
        }
      },
      ImageDescCard: {
        dummy_json: {
          label: 'ImageDescCard',
          innerText: '',
          children: [
            { label: 'Image', innerText: '', src: '#', alt: 'Alt text' },
            {
              label: 'Info',
              innerText: '',
              children: [
                {
                  label: 'TypographyText',
                  innerText: '',
                  type: 'section-heading',
                  link: '#'
                },
                { label: 'Description', innerText: '', alignment: 'justify' }
              ]
            }
          ]
        }
      },
      ImageCardwithoutButton: {
        dummy_json: {
          label: 'ImageCard',
          innerText: '',
          children: [
            { label: 'Image', innerText: '', src: '#' },
            {
              label: 'Content',
              innerText: '',
              children: [
                { label: 'TypographyText', innerText: '', type: 'sub-heading' },
                { label: 'TypographyText', innerText: '', type: 'intro-text' }
              ]
            }
          ]
        }
      },

      NumberedCard: {
        dummy_json: {
          label: 'NumberedCardContainer',
          innerText: '',
          children: [
            {
              label: 'NumberedCard',
              innerText: '',
              title: '',
              children: [{ label: 'Description', innerText: '' }]
            }
          ]
        }
      },

      StatsCard: {
        dummy_json: {
          label: 'StatsCard',
          innerText: '',
          children: [
            {
              label: 'Icon',
              innerText: '',
              'data-icon': 'convo_hat',
              'data-icon-size': '32px'
            },
            {
              label: 'Info',
              innerText: '',
              children: [
                { label: 'TypographyText', innerText: '', type: 'sub-heading' },
                {
                  label: 'TypographyText',
                  innerText: '',
                  type: 'one-liner-captions'
                }
              ]
            }
          ]
        }
      },

      SpotlightCard: {
        dummy_json: {
          label: 'SpotlightCard',
          innerText: '',
          link: '#',
          caption: '',
          children: [{ label: 'Image', innerText: '', src: '#' }]
        }
      },
      TextCard: {
        dummy_json: {
          label: 'TextCard',
          innerText: '',
          children: [
            { label: 'TypographyText', innerText: '', type: 'sub-heading' },
            { label: 'TypographyText', innerText: '', type: 'intro-text' },
            { label: 'ArrowLink', innerText: '', link: '#', blue: 'true' }
          ]
        }
      },
      ProfilePlaceholder: {
        dummy_json: {
          label: 'ProfilePlaceholder',
          innerText: '',
          link: '#',
          children: [
            {
              label: 'Icon',
              innerText: '',
              'data-icon': 'students',
              'data-icon-size': '32px'
            },
            {
              label: 'Info',
              innerText: '',
              children: [
                { label: 'TypographyText', innerText: '', type: 'sub-heading' },
                { label: 'TypographyText', innerText: '', type: 'intro-text' }
              ]
            }
          ]
        }
      }
    }
  },
  Tabs: {
    types: {
      PrimaryTab: {
        dummy_json: {
          label: 'TabContainer',
          innerText: '',
          type: 'primary',
          children: [
            {
              label: 'Tab',
              innerText: 'Tab Title',
              children: [{ label: 'Content', innerText: '' }]
            }
          ]
        }
      },
      SecondaryTab: {
        dummy_json: {
          label: 'TabContainer',
          innerText: '',
          type: 'secondary',
          children: [
            {
              label: 'Tab',
              innerText: 'Tab Title',
              children: [{ label: 'Content', innerText: '' }]
            }
          ]
        }
      }
    }
  },
  Tab: {
    dummy_json: {
      label: 'Tab',
      innerText: 'Tab Title',
      children: [{ label: 'Content', innerText: '' }]
    },
    active_primary: [
      'Tabs',
      'SecondaryTab',
      'FlexBox',
      'Description',
      'Accordion',
      'ImageAccordion',
      'Slider',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'PublicationList',
      'NumberedList',
      'Table',
      'TitleBar',
      'NormalAccordion',
      'Links',
      'ArrowLink',
      'TextLink',
      'MultiButton',
      'Gallery'
    ],
    active_secondary: [
      'FlexBox',
      'Description',
      'Accordion',
      'ImageAccordion',
      'Slider',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'PublicationList',
      'NumberedList',
      'Table',
      'TitleBar',
      'NormalAccordion',
      'Links',
      'ArrowLink',
      'TextLink',
      'MultiButton',
      'Gallery'
    ]
  },
  //Items added in Content hence same labels as
  Content: {
    dummy_json: {
      label: 'Content',
      innerText: ''
    },
    active_primary: [
      'Tabs',
      'SecondaryTab',
      'FlexBox',
      'Description',
      'Accordion',
      'ImageAccordion',
      'Slider',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'PublicationList'
    ],
    active_secondary: [
      'FlexBox',
      'Description',
      'Accordion',
      'ImageAccordion',
      'Slider',
      'Lists',
      'BasicList',
      'BasicBlueList',
      'BulletedList',
      'PublicationList'
    ]
  },
  Links: {
    types: {
      TextLink: {
        dummy_json: { label: 'TextLink', innerText: '', link: '#' }
      },
      ArrowLink: {
        dummy_json: { label: 'ArrowLink', innerText: '', link: '#' }
      },
      Button: {
        dummy_json: { label: 'Button', innerText: '', link: '#' }
      },
      MultiButton: {
        dummy_json: {
          label: 'MultiButton',
          innerText: '',
          children: [
            { label: 'Button', innerText: '', link: '#' },
            { label: 'Button', innerText: '', link: '#', inverted: 'true' }
          ]
        }
      }
    }
  },
  Slider: {
    dummy_json: { label: 'Slider', innerText: '' },
    active: [
      'Cards',
      'ImageCard',
      'ImageCardwithoutButton',
      'SpotlightCard',
      'ImageDescCard'
    ]
  },
  FlexBox: {
    dummy_json: { label: 'FlexBox', innerText: '' },
    active: [
      'Cards',
      'CompleteInfoCard',
      'DescriptionCard',
      'DescriptionCardContainer',
      'FacultyCard',
      'IconCard',
      'NumberedCard',
      'NumberedCardContainer',
      'SpotlightCard',
      'StatsCard',
      'TextCard',
      'ProfilePlaceholder',
      'ImageDescCard',
      'ImageCardwithoutButton',
      'ImageCard'
    ]
  },
  Accordion: {
    types: {
      NormalAccordion: {
        dummy_json: {
          label: 'NormalAccordion',
          innerText: '',
          children: [
            { label: 'TypographyText', innerText: '', type: 'section-heading' },
            {
              label: 'Item',
              innerText: '',
              children: [
                { label: 'TypographyText', innerText: '', type: 'sub-heading' }
              ]
            }
          ]
        },
        active: [
          'Description',
          'Lists',
          'BulletedList',
          'Links',
          'ArrowLink',
          'TextLink',
          'Table',
          'MultiButton'
        ]
      },
      ImageAccordion: {
        dummy_json: {
          label: 'ImageAccordion',
          innerText: '',
          children: [
            { label: 'TypographyText', innerText: '', type: 'section-heading' },
            {
              label: 'Item',
              innerText: '',
              children: [
                { label: 'FluidImage', innerText: '', src: '#' },
                {
                  label: 'Content',
                  innerText: '',
                  children: [
                    {
                      label: 'TypographyText',
                      innerText: 'Item Heading',
                      type: 'sub-heading'
                    }
                  ]
                }
              ]
            }
          ]
        },
        active: [
          'Description',
          'Lists',
          'BulletedList',
          'Links',
          'ArrowLink',
          'TextLink',

          'MultiButton'
        ]
      }
    }
  },
  Item: {
    active: [
      'Description',
      'Lists',
      'BulletedList',
      'Links',
      'ArrowLink',
      'TextLink',
      'NumberedList',
      'MultiButton',
      'Table'
    ]
  },
  Lists: {
    types: {
      BasicList: {
        dummy_json: {
          label: 'BasicList',
          innerText: '',
          children: [
            // {
            //   label: 'ListItem',
            //   innerText: '',
            //   children: [
            //     { label: 'Typography', innerText: '', type: 'sub-heading' },
            //     { label: 'Typography', innerText: '', type: 'intro-text' }
            //   ]
            // }
          ]
        },
        active: ['ListItem', 'EventItem']
      },
      NumberedList: {
        dummy_json: {
          label: 'NumberedList',
          innerText: '',
          children: [
            {
              label: 'ListItem',
              innerText: '',
              link: '#',
              children: [
                {
                  label: 'Content',
                  innerText: '',
                  children: [
                    {
                      label: 'TypographyText',
                      innerText: 'Heading',
                      type: 'sub-heading'
                    },
                    {
                      label: 'TypographyText',
                      innerText: 'Description',
                      type: 'one-liner-captions'
                    }
                  ]
                }
              ]
            }
          ]
        },
        active: ['ListItem']
      },
      BlueBasicList: {
        dummy_json: {
          label: 'BlueBasicList',
          innerText: '',
          children: []
        }
      },
      BulletedList: {
        dummy_json: {
          label: 'BulletedList',
          innerText: '',
          'data-icon': 'download',
          'data-icon-size': '32px',
          children: [
            {
              label: 'ListItem',
              innerText: '',
              link: '#',
              children: [
                {
                  label: 'TypographyText',
                  innerText: '',
                  type: 'intro-text'
                }
              ]
            }
          ]
        },
        active: ['ListItem']
      },
      PublicationList: {
        dummy_json: {
          label: 'PublicationList',
          innerText: '',
          children: [
            {
              label: 'PublicationListItem',
              innerText: '',
              children: [
                {
                  label: 'TitleBar',
                  innerText: '',
                  children: [
                    {
                      label: 'TypographyText',
                      innerText: '',
                      type: 'intro-text'
                    },
                    { label: 'Button', innerText: '', link: '#' }
                  ]
                },
                { label: 'TypographyText', innerText: '', type: 'intro-text' },
                { label: 'TypographyText', innerText: '', type: 'intro-text' }
              ]
            }
          ]
        },
        active: ['PublicationListItem']
      },
      FacultyList: {
        dummy_json: {
          label: 'FacultyList',
          innerText: '',
          children: [],
          department_code: '',
          show_retired_faculty: "true",
          show_ex_faculty: "false",
          show_adjunct_faculty: "false",
          show_visiting_faculty: "false",
          show_professor_of_practice: "false",
        }
      },
      AlumniList: {
        dummy_json: {
          label: 'AlumniList',
          innerText: '',
          children: [],
          degree: '',
          branch: '',
          year: ''
        }
      },
      StudentList: {
        dummy_json: {
          label: 'StudentList',
          innerText: '',
          children: [],
          degree: '',
          branch: '',
          year: ''
        }
      },
      NoticeList: {
        dummy_json: {
          label: 'NoticeList',
          innerText: '',
          children: [],
          'banner-name': ''
        }
      }
    }
  },
  Carousel: {
    dummy_json: {
      label: 'Carousel',
      innerText: '',
      children: [
        {
          label: 'FluidImage', innerText: '', src: '#', alt: 'Alt', contentLink: '',
          children: [
            { label: 'TypographyText', innerText: '', type: 'section-heading' },
            { label: 'TypographyText', innerText: '', type: 'intro-text' }
          ]
        },
      ]
    }
  },
  Gallery: {
    dummy_json: {
      label: 'Gallery',
      innerText: '',
      children: [{ label: 'FluidImage', innerText: '', src: '#', alt: 'Alt' }]
    }
  },
  Table: {
    dummy_json: {
      label: 'Table',
      src: ''
    }
  },
  TitleBar: {
    dummy_json: {
      label: 'TitleBar',
      innerText: '',
      children: [
        { label: 'TypographyText', innerText: '', type: 'section-heading' },
        { label: 'TextLink', innerText: '', link: '#' }
      ]
    },
    optional_fields: {
      title_type: [
        {
          key: 'section-heading',
          value: 'section-heading',
          label: 'Section Heading (h1)'
        },
        { key: 'sub-heading', value: 'sub-heading', label: 'Sub Heading (h3)' },
        { key: 'intro-text', value: 'intro-text', label: 'Intro Text (h5)' }
      ]
    }
  },
  Iframe: {
    dummy_json: {
      label: 'Iframe',
      height: '400px',
      title: '',
      src: ''
    }
  },
  Image: {
    dummy_json: {
      label: 'Image',
      title: '',
      src: ''
    }
  }
}