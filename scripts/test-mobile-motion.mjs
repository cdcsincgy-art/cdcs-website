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
  const story=page.locator("[data-scroll-story]");
  await story.scrollIntoViewIfNeeded();
  await page.waitForFunction(()=>document.querySelector("[data-scroll-story]")?.hasAttribute("data-story-ready"));
  const scrollChapter=async i=>{
    await page.evaluate(i=>{const step=document.querySelector('[data-story-step="'+i+'"]');if(!step)throw Error("Missing chapter");const r=step.getBoundingClientRect();window.scrollTo({top:window.scrollY+r.top+r.height/2-window.innerHeight*.70,behavior:"instant"});},i);
    await page.waitForFunction(i=>document.querySelector("[data-scroll-story]")?.getAttribute("data-story-active")===String(i),i);
    await page.waitForTimeout(200);
  };
  await scrollChapter(0);
  const initial=await story.locator('[data-story-panel="0"]').evaluate(el=>getComputedStyle(el).transform);
  await scrollChapter(1);
  const changed=await story.locator('[data-story-panel="0"]').evaluate(el=>getComputedStyle(el).transform);
  assert.notEqual(initial,changed,"Vertical scrolling must transform project scene");
  assert.equal(await story.locator(".story-sticky").evaluate(el=>getComputedStyle(el).position),"sticky");
  await scrollChapter(2);
  console.log("PASS: vertical scroll alone advances all three sticky 3D chapters.");
  // Scroll-triggered words now use a finite CSS entrance, not continuous
  // per-word style updates. Verify the animation starts and then settles.
  const heading=page.locator("#capability-divisions h2").first();
  await page.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
  await page.waitForFunction(()=>!document.querySelector("#capability-divisions h2")?.hasAttribute("data-kinetic-active"));
  await page.evaluate(()=>{const el=document.querySelector("#capability-divisions h2");const r=el.getBoundingClientRect();window.scrollTo({top:window.scrollY+r.top-window.innerHeight*.62,behavior:"instant"});});
  await page.waitForFunction(()=>document.querySelector("#capability-divisions h2 .kinetic-word")?.getAnimations().some(a=>a.playState==="running"));
  const word=heading.locator(".kinetic-word").first();
  const during=await word.evaluate(el=>getComputedStyle(el).transform);
  assert.notEqual(during,"none","Word must animate on viewport entrance");
  await page.waitForFunction(()=>document.querySelector("#capability-divisions h2 .kinetic-word")?.getAnimations().length===0);
  assert.equal(await word.evaluate(el=>getComputedStyle(el).transform),"none","Word settles with no continuous transform");
  console.log("PASS: scroll-triggered words animate and settle without per-frame updates.");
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
  assert.equal(await quiet.locator("#capability-divisions h2 .kinetic-word").first().evaluate(el=>getComputedStyle(el).transform),"none");
  console.log("PASS: reduced-motion setting respected.");
} finally {await browser.close();}
