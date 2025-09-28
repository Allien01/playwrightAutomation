//Imports start here
import {expect, type Locator, type Page} from "@playwright/test"
//Imports ends here

//Class starts here

export class HomePage {
readonly page: Page;
readonly dynamicIdLink: Locator;
//Constructor starts here
constructor(page: Page){
    this.page = page;
    this.dynamicIdLink = page.locator('#overview .row:nth-child(1) .col-sm:nth-child(1) a')
}
}


//Constructor ends here

//Methods starts here
public async clickOnDynamicLink() {
    await this.dynamicIdLink.waitFor(state: 'attached')
    await this.dynamicIdLink.waitFor(state: 'visible')
    await this.dynamicIdLink.scrollIntoViewIfNeed()
    await this.dynamicIdLink.click()
}



//Methods ends here


//Class ends here