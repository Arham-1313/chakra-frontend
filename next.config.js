module.exports = {
  reactStrictMode: true,
  webpack: (config, options) => {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack']
    })

    return config
  },
  async rewrites () {
    return [
      {
        source: '/api/:path*/',
        destination: 'http://localhost:8000/:path*/' // Proxy to Backend
      },
      {
        source: '/library/path*',
        destination: 'https://cmsredesign.channeli.in/library/path*'
      }
    ]
  },
  trailingSlash: true
}
