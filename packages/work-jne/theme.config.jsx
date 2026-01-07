export default {
  logo: <span>🏛️ JNE Documentation</span>,
  project: {
    link: 'https://github.com'
  },
  docsRepositoryBase: 'https://github.com',
  footer: {
    text: 'JNE Documentation - Jurado Nacional de Elecciones'
  },
  useNextSeoProps() {
    return {
      titleTemplate: '%s – JNE Docs'
    }
  }
}