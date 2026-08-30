import { Given, When, Then, Before,After,AfterAll,BeforeAll } from "@cucumber/cucumber";
import type { Page } from "@playwright/test";
import { expect,request,test } from "@playwright/test";
import { ChildPage } from "../pages/childPage.ts";
import { CommonUi } from "../pages/ComonUi.ts";



Given('user is on login page {string}', {timeout:3000}, async function (keyword:string) {
    const coc = new ChildPage(this.page,this.request);
    await coc.ApiGetExample();
    await coc.ApiPostExample();
});

Given('user enters username {string} and password {string}', async function (username:string, password:string) {

    const Ui=new CommonUi(this.page, this.page.locator('css=selector'), this.request);

});