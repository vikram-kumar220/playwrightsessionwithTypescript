import { expect,Page } from '@playwright/test';
import { customLogger } from '../logger/customlogger';
export class Homepage {
logger = new customLogger();
    readonly page: Page;
    readonly healthlink;
    readonly searchIconLink;
    readonly   searchInput;
    readonly searchButton;
    constructor(page: Page) {
        this.page = page;
        this.healthlink =page.locator('xpath=//span[contains(text(),"Health")]');
        this.searchIconLink =page.locator('xpath=//div[@class="aarp-c-search-icon"]');
        this.searchInput =page.locator('xpath=//input[@class="search-modal__inputbox"]');
        this.searchButton =page.locator('xpath=//button[@data-formelementid="SEARCH-BTN-CLICK"]');

    }
    async goto(){
        await this.page.goto('https://www.aarp.org/');
        this.logger.info
    }

    async clickOnhealthLink(){
        const healthlink =this.healthlink;
        await healthlink.hover();
        await healthlink.click();
    }

    async  clickonSearchIcon(){
        const searchicon =this.searchIconLink
        await searchicon.click();
    }
    async searchfunctionlity(){
        const searchinout =this.searchInput
        await searchinout.fill('Health');
        const searchButton = this.searchButton
        await searchButton.click();
    }

    async getAllthepouplarsearch(){
        const inputElements = this.page.locator('.search-popular__links a');
         const allTexts: string[] = await inputElements.allTextContents();
        console.log(allTexts);
    }

    
}