const proxy = process.env.PROXY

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
        destination: `http://django${proxy}:${proxy}/:path*/` // Proxy to Backend
      }
    ]
  },
  trailingSlash: true
}
