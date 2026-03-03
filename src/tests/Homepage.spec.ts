import {test,expect} from '@playwright/test';
import { Homepage } from '../pages/HomePage';
test('click on health link', async({page})=>{
    const Homepageomepage = new Homepage(page);
    await Homepageomepage.goto();
    await Homepageomepage.clickOnhealthLink();

});

test('click on search icon and search for Health', async({page})=>{
    const Homepageomepage = new Homepage(page);
    await Homepageomepage.goto();
    await Homepageomepage.clickonSearchIcon();
    await Homepageomepage.searchfunctionlity();
});

test('Get All the Popular Search Links', async({page})=>{
    const Homepageomepage = new Homepage(page);
    await Homepageomepage.goto();
    await Homepageomepage.clickonSearchIcon();
    await Homepageomepage.getAllthepouplarsearch();
});