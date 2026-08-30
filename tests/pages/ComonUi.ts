import type { Locator, Page } from "@playwright/test";


export class CommonUi {

    page!: Page;
    username: Locator;
    request!: Request;

    pin!: Locator;

    constructor(page: Page, locator: Locator, request: Request) {
        this.page = page;
        this.username = page.locator('css=selector');
        this.request = request;
this.pin = page.locator('css=selector');
       
    }

    async enterUsername(username: string) {
        await this.username.fill(username);
    }
    async enterPin(pin: string) {
        await this.pin.fill(pin);
    }

}