export default {
  logo: <span>📚 Shared Documentation</span>,
  project: {
    link: 'https://github.com'
  },
  docsRepositoryBase: 'https://github.com',
  footer: {
    text: 'Shared Documentation'
  },
  useNextSeoProps() {
    return {
      titleTemplate: '%s – Shared Docs'
    }
  }
}