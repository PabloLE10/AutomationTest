import { HomePage } from "../pages/home_page"
import { QuotePage } from "../pages/quote_page"
import { data } from "../fixtures/newData.json"

const homePage = new HomePage()
const quotePage = new QuotePage()


describe('Astro Flow Automation', () => {
  data.forEach((quote)=>{
    it('Quote sent successfully', () => {

      //Visit the webpage
      cy.visit('https://astroflow.wingflows.com/')

      //On the homepage click the request button
      homePage.clickRequestButton()

      cy.on('window:alert', (text) => {
      expect(text).to.equal(
        'Thank you for your request! We will contact you within 24 hours.'
      )
      })

      //Create Quote
      quotePage.createQuote(quote.firstName,quote.lastName,quote.email,
        quote.phone,quote.company,quote.industry,quote.timeline,quote.volume,quote.details)
    
    })
  })
})