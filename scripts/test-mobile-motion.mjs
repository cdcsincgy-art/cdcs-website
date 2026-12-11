import assert from "node:assert/strict";
import { webkit, devices } from "playwright";
const browser=await webkit.launch({headless:true});
try {
  const context=await browser.newContext({...devices["iPhone 13"],reducedMotion:"no-preference"});
  const page=await context.newPage();
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.goto("http://127.0.0.1:8765/",{waitUntil:"networkidle"});
  const carousel=page.locator("[data-dimensional-hero]");
  await carousel.waitFor({state:"visible"});
  const front=carousel.locator('[data-orbit-slot="front"]');
  const original=await front.getAttribute("aria-label");
  await carousel.getByRole("button",{name:"Next project",exact:true}).tap();
  await page.waitForFunction(before=>document.querySelector('[data-orbit-slot="front"]')?.getAttribute("aria-label")!==before,original);
  const second=await front.getAttribute("aria-label");
  assert.notEqual(second,original,"Tap must rotate the front card");
  await page.waitForTimeout(750);
  // Synthetic touch-pointer gesture checks the same mobile interaction handlers.
  await carousel.locator(".orbit-stage").evaluate(el=>{
    const r=el.getBoundingClientRect(),x=r.left+r.width*.75,y=r.top+r.height*.5;
    const send=(type,cx)=>el.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerType:"touch",pointerId:9,isPrimary:true,button:0,clientX:cx,clientY:y}));
    send("pointerdown",x);send("pointerup",x-110);
  });
  await page.waitForFunction(before=>document.querySelector('[data-orbit-slot="front"]')?.getAttribute("aria-label")!==before,second);
  const card=page.locator("#capability-divisions [data-pop-scroll]").first();
  await card.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector("#capability-divisions [data-pop-scroll]")?.hasAttribute("data-pop-active"));
  await page.evaluate(()=>window.scrollBy(0,170));
  await page.waitForTimeout(250);
  const a=await card.evaluate(el=>getComputedStyle(el).transform);
  await page.evaluate(()=>window.scrollBy(0,-110));
  await page.waitForTimeout(250);
  const b=await card.evaluate(el=>getComputedStyle(el).transform);
  assert.notEqual(a,b,"Scrolling must change 3D transform");
  assert.match(b,/matrix3d/,"Card must have a 3D transform");
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),true,"No horizontal page overflow");
  assert.deepEqual(errors,[],"No runtime exceptions");
  console.log("PASS: iPhone WebKit emulation — tap, synthetic swipe, scroll-driven matrix3d and viewport width.");
  await context.close();
  const reduced=await browser.newContext({...devices["iPhone 13"],reducedMotion:"reduce"});
  const quiet=await reduced.newPage();
  await quiet.goto("http://127.0.0.1:8765/",{waitUntil:"networkidle"});
  await quiet.locator("#capability-divisions [data-pop-scroll]").first().scrollIntoViewIfNeeded();
  assert.equal(await quiet.locator("#capability-divisions [data-pop-scroll]").first().evaluate(el=>getComputedStyle(el).transform),"none");
  console.log("PASS: reduced-motion setting respected.");
} finally {await browser.close();}
