export class QuotePage{
    //Elements
    //Contact Information
    firstName_input = '#firstName'
    lastName_input = '#lastName'
    email_input = '#email'
    phone_input = '#phone'

    //Company Information
    company_input = '#company'
    industry_select = '#industry'

    //Service Requirements
    warehousing_checkbox = '#warehousing'
    timeline_select = '#timeline'
    volume_input = '#volume'
    details_input = '#details'
    submit_button = '.w-full > span'



    //Methods
    createQuote(firstName,lastName,email,phone,company,industry,timeline,volume,details){
        this.inputFirstName(firstName)
        this.inputLastName(lastName)
        this.inputEmail(email)
        this.inputPhone(phone)
        this.inputCompany(company)
        this.selectIndustry(industry)
        this.checkWarehousing()
        this.selectTimeline(timeline)
        this.inputVolume(volume)
        this.inputDetails(details)
        this.clickSubmit()
    }

    inputFirstName(firstName){
        cy.get(this.firstName_input).should('be.visible')
        cy.get(this.firstName_input).clear().type(firstName)
    }

    inputLastName(lastName){
        cy.get(this.lastName_input).should('be.visible')
        cy.get(this.lastName_input).clear().type(lastName)
    }

    inputEmail(email){
        cy.get(this.email_input).should('be.visible')
        cy.get(this.email_input).clear().type(email)
    }

    inputPhone(phone){
        cy.get(this.phone_input).should('be.visible')
        cy.get(this.phone_input).clear().type(phone)
    }

    inputCompany(company){
        cy.get(this.company_input).should('be.visible')
        cy.get(this.company_input).clear().type(company)
    }

    selectIndustry(industry){
        cy.get(this.industry_select).should('be.visible')
        cy.get(this.industry_select).select(industry)
    }

    checkWarehousing(){
        cy.get(this.warehousing_checkbox).should('be.visible')
        cy.get(this.warehousing_checkbox).click()
    }

    selectTimeline(timeline){
        cy.get(this.timeline_select).should('be.visible')
        cy.get(this.timeline_select).select(timeline)
    }
    
    inputVolume(volume){
        cy.get(this.volume_input).should('be.visible')
        cy.get(this.volume_input).clear().type(volume)
    }

    inputDetails(details){
        cy.get(this.details_input).should('be.visible')
        cy.get(this.details_input).clear().type(details)
    }

    clickSubmit(){
        cy.get(this.submit_button).should('be.visible')
        cy.get(this.submit_button).click()
    }
}