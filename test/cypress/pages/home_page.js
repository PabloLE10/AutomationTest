export class HomePage{
    //Elements
    request_button = '.bg-primary-800'

    //Methods
    clickRequestButton(){
        cy.get(this.request_button).click()
    }
}