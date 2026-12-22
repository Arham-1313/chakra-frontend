// Minimal page JSON fixture for edit page e2e tests; string IDs match activeComponentId.toString() === lookups.
module.exports = {
  body_id: '2',
  json: {
    id: '0',
    label: 'HTML',
    children: [
      { id: '1', label: 'Head', children: [] },
      {
        id: '2',
        label: 'Body',
        children: [
          { id: '3', label: 'Header', children: [] },
          { id: '4', label: 'Breadcrumb', children: [] },
          {
            id: '5',
            label: 'FullWidthContainer',
            innerText: '',
            children: [
              {
                id: '6',
                label: 'TitleBar',
                innerText: '',
                children: [
                  { id: '7', label: 'TypographyText', innerText: 'Welcome', type: 'section-heading' },
                  { id: '8', label: 'TextLink', innerText: 'Read more', link: '#' }
                ]
              },
              {
                id: '9',
                label: 'Iframe',
                height: '400px',
                title: 'Campus Map',
                src: 'https://example.com'
              }
            ]
          },
          { id: '10', label: 'Footer', children: [] }
        ]
      }
    ]
  }
}
