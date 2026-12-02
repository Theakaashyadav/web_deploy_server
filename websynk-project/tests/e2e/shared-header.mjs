import assert from 'node:assert/strict';
import { chromium } from '@playwright/test';

const origin=process.env.E2E_ORIGIN || 'http://127.0.0.1:3100';
const browser=await chromium.launch({
  executablePath:process.env.E2E_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
try {
  for (const width of [1440,390]) {
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce',hasTouch:width===390});
    await page.route('https://www.googletagmanager.com/**',route=>route.fulfill({body:''}));
    await page.goto(origin,{waitUntil:'networkidle'});
    await page.locator('button[type="submit"]:enabled').first().waitFor();
    const header=page.locator('[data-shared-header]');
    const mobile=width===390;
    const nav=page.getByRole('navigation',{name:mobile?'Mobile navigation':'Main navigation'});
    const opener=page.getByLabel('Open navigation');
    const height=(await header.boundingBox()).height;
    assert.equal(height,mobile?64:76);
    const element=await header.elementHandle();
    if(!mobile){
      for(const checkWidth of [768,1024,1280,1440]){
        await page.setViewportSize({width:checkWidth,height:900});
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        if(checkWidth>960)assert.ok(await nav.isVisible());
        else assert.ok(await opener.isVisible());
      }
      await page.screenshot({path:'tests/artifacts/header-desktop-1440.png',caret:'initial'});
    }
    const openMobile=async()=>{if(mobile)await opener.click();};
    const toggle=async(label)=>{
      const trigger=nav.getByLabel(`Toggle ${label} menu`);
      if(mobile)await trigger.tap();
      else await trigger.press('Enter');
    };
    const check=async(path)=>{
      await page.waitForURL(url=>url.pathname===path);
      await page.waitForLoadState('networkidle');
      await (mobile?page.locator('#agency-mobile-navigation'):nav).locator('a[aria-current]').first().waitFor({state:mobile?'attached':'visible'});
      await header.locator('details[open]').first().waitFor({state:'detached'});
      assert.equal(await header.count(),1);
      assert.ok(await element.evaluate(node=>node===document.querySelector('[data-shared-header]')));
      assert.equal((await header.boundingBox()).height,height);
      await page.evaluate(()=>scrollTo(0,500));
      await page.waitForFunction(()=>window.scrollY>0);
      assert.ok(Math.abs((await header.boundingBox()).y)<1);
      assert.equal(await header.locator('details[open]').count(),0);
    };
    await openMobile();
    const primaryLinks=nav.locator(':scope > a, :scope > [data-service-nav] > a');
    const labels=await primaryLinks.allTextContents();
    assert.deepEqual(labels.slice(mobile?1:0,mobile?6:5),['Services','Industries','Process','About','Contact']);
    if(mobile) assert.match(labels[0],/Get a Proposal/);
    else assert.equal(await primaryLinks.evaluateAll(links=>new Set(links.map(link=>Math.round(link.getBoundingClientRect().top))).size),1,'Desktop labels share one row');
    if(mobile) await page.screenshot({path:'tests/artifacts/header-mobile-expanded-390.png',caret:'initial'});
    await toggle('services');
    if(!mobile){
      await page.screenshot({path:'tests/artifacts/header-services-mega-1440.png',caret:'initial'});
      await nav.getByLabel('Toggle services menu').focus();
      await page.keyboard.press('Escape');
      assert.equal(await header.locator('details[open]').count(),0);
      assert.ok(await nav.getByLabel('Toggle services menu').evaluate(node=>node===document.activeElement));
      await toggle('services');
    }
    await nav.getByRole('button',{name:'Web Development',exact:true}).click();
    assert.equal((await header.boundingBox()).height,height);
    if(mobile){
      const panel=await nav.boundingBox();
      const dock=await page.locator('[data-contact-actions]').boundingBox();
      assert.ok(panel.y+panel.height<=dock.y+1,'Mobile panel clears contact dock');
    }
    await nav.getByRole('link',{name:'Website Development',exact:true}).click();
    await check('/services/website-development/');
    await openMobile();
    await toggle('industries');
    await nav.getByRole('link',{name:'Real Estate',exact:true}).click();
    await check('/industries/real-estate/');
    await openMobile();
    await nav.getByRole('link',{name:'Contact',exact:true}).click();
    await check('/contact/');
    await page.goBack();
    await check('/industries/real-estate/');
    await page.goForward();
    await check('/contact/');
    await openMobile();
    await (mobile?nav:header).getByRole('link',{name:'Get a Proposal',exact:true}).click();
    await page.waitForURL('**/contact/#consultation');
    await page.waitForFunction(offset=>{
      const top=document.querySelector('#consultation')?.getBoundingClientRect().top;
      return top!==undefined && top>=offset-1 && top<innerHeight-65;
    },height);
    const direct=await page.goto(origin+'/industries/healthcare/',{waitUntil:'networkidle'});
    assert.equal(direct?.status(),200);
    assert.equal(await header.count(),1);
    assert.equal((await header.boundingBox()).height,height);
    console.log(`${width}px: persistent header (${height}px), sticky scroll, menus, history, anchors and direct load passed`);
    await page.close();
  }
  const page=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'});
  await page.route('https://www.googletagmanager.com/**',route=>route.fulfill({body:''}));
  await page.goto(origin,{waitUntil:'networkidle'});
  await page.locator('button[type="submit"]:enabled').first().waitFor();
  const nav=page.getByRole('navigation',{name:'Main navigation'});
  const header=page.locator('[data-shared-header]');
  const before=await header.boundingBox();
  const mainBefore=await page.locator('main').boundingBox();
  for(const label of ['Services','Industries']){
    const trigger=nav.getByLabel(`Toggle ${label.toLowerCase()} menu`);
    const panel=nav.locator(`[data-catalogue-panel="${label.toLowerCase()}"]`);
    await nav.getByRole('link',{name:label,exact:true}).hover();
    await panel.waitFor();
    assert.equal(await nav.locator('details[open]').count(),1);
    await trigger.hover();
    await panel.hover({position:{x:24,y:24}});
    assert.equal(await panel.isVisible(),true);
    assert.deepEqual(await header.boundingBox(),before);
    assert.equal((await page.locator('main').boundingBox()).y,mainBefore.y);
    await page.mouse.move(5,650);
    assert.equal(await panel.isVisible(),true,'Close is delayed');
    await panel.hover({position:{x:24,y:24}});
    await page.waitForTimeout(200);
    assert.equal(await panel.isVisible(),true,'Pointer return cancels dismissal');
    await trigger.hover();
    await page.keyboard.press('Escape');
    await panel.waitFor({state:'hidden'});
    assert.ok(await trigger.evaluate(node=>node===document.activeElement));
    await page.waitForTimeout(200);
    assert.equal(await panel.isVisible(),false,'Escape stays dismissed while the pointer is stationary');
    await page.mouse.move(5,650);
    await trigger.hover();
    await panel.waitFor();
    await page.mouse.move(5,650);
    await panel.waitFor({state:'hidden'});
    await trigger.hover();
    await panel.waitFor();
  }
  await nav.locator('[data-catalogue-panel="industries"] a[href="/industries/real-estate/"]').click();
  await page.waitForURL('**/industries/real-estate/');
  assert.equal(await nav.locator('details[open]').count(),0);
  await page.close();
  console.log('Both desktop hover menus passed: label, chevron, panel, delay, cancellation, switching, Escape and destination navigation.');
} finally {
  await browser.close();
}
