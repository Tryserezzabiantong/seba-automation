const { I } = inject();
module.exports = {
 // Homepage locators
 url: '/',
 urlProduct: '/produkte?tx_sebaproducts_sebaproducts%5Baction%5D=list&tx_sebaproducts_sebaproducts%5Bcontroller%5D=Product&tx_sebaproducts_sebaproducts%5Bprimarycategory%5D=1&cHash=2fdce1d4e91b5e285245145f511d0f3e',
 urlService: '/service',
 urlEvents: '/veranstaltungen-messen',
 urlProject: '/projekte/referenzprojekte',
 urlNews: '/news/news-liste',
 urlAboutUs: '/ueber-uns',
 urlJobsandCarrier: '/jobs-karriere',
 urlDownloads: '/downloads',

 // Locators for page elements
 navigation: {
  productsLink: 'a[title="Produkte"]',
 },

 // Header locators
 header: {
  logo: '//img[@alt="SEBA Hydrometrie"]',
  title: 'SEBA - Hydrologische Messtechnik für Wasserstand und -qualität',
  logo: 'img[src *= "csm_logo"]',
  titleProduct: 'a[href="/produkte?primarycategory=1&cHash=817c998c02fdd7fe7de9dd895933593c"]',
  titleService: 'a[href="/service"]',
  titleEventsandTradeFairs: 'a[href="/veranstaltungen-messen"]',
  titleProject: 'a[href = "/projekte/referenzprojekte"]',
  titleNews: 'a[href="/news/news-liste"]',
  titleAboutUs: 'a[href="/ueber-uns"]',
  titleJobsandCarrier: 'a[href="/jobs-karriere"]',
  titleDownloads: 'a[href="/downloads"]',
 },

 //Footer locators
 footer: {
  footerWrapper: '.footer-wrapper',
  titlePrivacyPolicy: 'a[href="/quicklinks/datenschutz"]',
  titleLegalNotice: 'a[href="/quicklinks/impressum"]',
  tilteGeneralTerms: 'a[href="/quicklinks/agb"]',
  titleContact: 'a[href="/popups/popups/kontakt"]',
 },
 // Produkte locators
 produkte: {
  linkAllProducts: 'a[href="/produkte?tx_sebaproducts_sebaproducts%5Baction%5D=list&tx_sebaproducts_sebaproducts%5Bcontroller%5D=Product&tx_sebaproducts_sebaproducts%5Bprimarycategory%5D=1&cHash=2fdce1d4e91b5e285245145f511d0f3e"',
 },

 verifyPage() {
  return this.url;
 }
};