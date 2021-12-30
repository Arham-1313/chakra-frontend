export const components = {
  Description: {
    dummy_json: {
      label: 'Description',
      innerText: ''
    }
  },
  Cards: {
    types: {
      CompleteInfoCard: {
        dummy_json: {
          label: 'CompleteInfoCard',
          children: [
            { label: 'Image', src: 'some_src' },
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
              type: 'intro-text'
            }
          ]
        }
      },
      ContactCard: {
        dummy_json: {
          label: 'ContactCard',
          innerText: '',
          children: [
            { label: 'TypographyText', innerText: '', type: 'section-heading' },
            { label: 'TypographyText', innerText: '', type: 'intro-text' },
            { label: 'TypographyText', innerText: '', type: 'intro-text' },
            { label: 'Icon', innerText: '', 'data-icon': 'phone_contact' },
            { label: 'TypographyText', innerText: '', type: 'intro-text' },
            { label: 'Icon', innerText: '', 'data-icon': 'mail_contact' },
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
                { label: 'Icon', innerText: '', 'data-icon': 'email' },
                { label: 'TypographyText', innerText: '', type: 'intro-text' },
                { label: 'Icon', innerText: '', 'data-icon': 'location' },
                { label: 'TypographyText', innerText: '', type: 'intro-text' },
                { label: 'Icon', innerText: '', 'data-icon': 'phone' },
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
            { label: 'Icon', innerText: '', 'data-icon': 'downward_polygon' },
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
            { label: 'Icon', innerText: '', 'data-icon': 'research' },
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
                { label: 'TypographyText', innerText: '', type: 'intro-text' },
                { label: 'Button', innerText: '', link: '#' }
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
          label: 'NumberedCard',
          innerText: '',
          title: '',
          children: [{ label: 'Description', innerText: '' }]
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
              'data-icon': 'stats_students_dark'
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
      }
    }
  }
}
