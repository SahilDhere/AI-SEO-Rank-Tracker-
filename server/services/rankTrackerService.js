// import { chromium } from "playwright-core";
// import Browserbase from "@browserbasehq/sdk";

// const bb = new Browserbase({
//   apiKey: process.env.BROWSERBASE_API_KEY,
// });

// // Search Google for a keyword an extract ranking result for a target domain

// export async function rankTracker(keyword, targetDomain){
//     let browser;
//     try {
//         // 1. Initialize Browserbase session & connect playright
//            const session = await bb.sessions.create({browserSettings : {blockAds : true}});
//            browser = await chromium.connectOverCDP(session.connectUrl)
//            const page = browser.contexts()[0].pages()[0]
//            page.setDefaultNavigationTimeout(45000);

//            // 2. Initial Google Visit & consent handling
//         //    await page.goto("https://www.google.com", {waitUntil : "networkidle"});  // 1. changes
//         await page.goto("https://www.google.com", { waitUntil: "domcontentloaded" });
//            try {
//             // const btn = await page.$('button[id="L2AGLb], form[action*="consent"] button')
//             const btn = await page.$('button[id="L2AGLb"], form[action*="consent"] button'); // change 5
//             if(btn){
//                 await btn.click()
//                 await page.waitForTimeout(1500);

//             }
//            } catch  {}

//            let found = null,
//                allResults = [];

//             const cleanTarget = targetDomain.replace("www.", "").toLowerCase();

//             // 3. Search Loop : Iterate through up to 5 pages of Google results

//             for(let gPage = 0; gPage <5; gPage++){
//                 // await page.goto(`https://www.google.com/search?q=${encodeURIComponent(keyword)}&start=${gPage * 10}&num=10&hl=en&gl=us`, {waitUntil : "networkidle"})

//                 await page.goto(`https://www.google.com/search?q=${encodeURIComponent(keyword)}&start=${gPage * 10}&num=10&hl=en&gl=us`, { waitUntil: "domcontentloaded" }); // change 2

//                 console.log("Google page URL:", page.url());   // changes 10
//                 console.log("Google page title:", await page.title());

//                 console.log(
//                     "Google page text:",
//                     (await page.locator("body").innerText()).slice(0, 1000)
//                 );

                


//                 // 4. Page Extraction : Retry up to 3 times if results are missing

//                 let pageResults = [];
//                 for(let retry = 0; retry<3; retry++){
//                     try {
//                         await page.waitForSelector('h3', {timeout:8000});
//                         await page.waitForTimeout(1500)
//                         pageResults = await page.evaluate(()=> Array.from(document.querySelectorAll("h3")).map((h3)=>{
//                             let a = h3.closest('a');
//                             if(!a){
//                                 let p = h3.parentElement;
//                                 for(let j=0; j<5 && p; j++, p = p.parentElement){
//                                     if(p.tagName === "A"){
//                                         a = p;
//                                         break;
//                                     }
//                                     const sub = p.querySelector("a[href]");
//                                     if(sub && sub.contains(h3)){
//                                         a = sub;
//                                         break;
//                                     }
//                                 }
//                             }
//                             if(!a || !a.href.startsWith("http") || a.href.includes('google.')) return null
//                             let s = "",
//                             c = a.parentElement;
//                             // for(let j = 0; j< 6 && j++; c = c.parentElement){
//                             for (let j = 0; j < 6 && c; j++, c = c.parentElement) {   // change 7
//                                 const txt = c.innerText || "";
//                                 if(txt.length > h3.innerText.length + 50){
//                                     s = (txt.split("\n").find((l)=>l.length > 30 && !l.includes(h3.innerText.substring(0, 20))) || "").trim().substring(0, 300);
//                                     if(s) break;
//                                 }
//                             }
//                             return {url:a.href, domain:new URL(a.href).hostname.replace("www.",""),title:h3.innerText.trim(), snippet : s}
//                         }).filter(Boolean)
//                     );
//                     if(pageResults.length > 0) break;
//                     // await page.reload({waitUntil:"networkidle"}); // change 3
//                     await page.reload({ waitUntil: "domcontentloaded" });
//                     } catch (err) {
//                         if(retry === 2) break;
//                         // await page.reload({waitUntil:"networkidle"}) 
//                         await page.reload({ waitUntil: "domcontentloaded" }); // change 4
//                     }
//                 }
                
//                 if(!pageResults.length) break;

//                 // 5. Result Synthesis : Update global results and check for target match

//                 for(const r of pageResults){
//                     r.position = allResults.length + 1;
//                     allResults.push(r)
//                     if(!found && (r.domain.toLowerCase().includes(cleanTarget) || cleanTarget.includes(r.domain.toLowerCase()))){
//                         found = {...r, page:gPage+1}
//                     }
//                 }

//                 if(found) break;
//                 await page.waitForTimeout(2000 + Math.random() * 2000);
//             }

//         //  6. Finalization : Close browser and extract competitor

//         await browser.close();
//         const competitors = allResults.filter((r)=>!r.domain.toLowerCase().includes(cleanTarget) && !cleanTarget.includes(r.domain.toLowerCase())).slice(0, 10);

//         return {
//             success : true,
//             data : {
//                 keyword,
//                 targetDomain,
//                 position : found?.position || null,
//                 page : found?.page || null,
//                 title : found?.title || "",
//                 snippet : found?.snippet || "",
//                 competitors,
//                 totalResultsScanned : allResults.length
//             }
//         }

//     } catch (error) {
//         console.error("Rank check error:", error.message)
//         if(browser) await browser.close().catch(()=>{})
//         return {success : false, error : error.message}
//     }
// }


// Rank tracker powered by SerpApi (no browser, no proxies, no CAPTCHAs).
// Requires Node 18+ (built-in fetch) and SERPAPI_KEY in your .env file.
//
// Cost note: every Google results page we request = 1 SerpApi search.
// SERP_MAX_PAGES controls how deep we look (1 page ~ top 10 results).

const SERPAPI_URL = "https://serpapi.com/search.json";
const MAX_PAGES = Number(process.env.SERP_MAX_PAGES) || 1;

// "https://www.W3Schools.com/python" -> "w3schools.com"
function normalizeDomain(input = "") {
  return input
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");
}

// Exact match or subdomain match (developer.mozilla.org matches mozilla.org)
function domainMatches(resultDomain, cleanTarget) {
  const d = normalizeDomain(resultDomain);
  return d === cleanTarget || d.endsWith("." + cleanTarget);
}

// Calls SerpApi for one results page and throws a tagged error on failure
async function fetchSerpPage(keyword, start) {
  const params = new URLSearchParams({
    engine: "google",
    q: keyword,
    google_domain: "google.com",
    gl: "us",
    hl: "en",
    start: String(start),
    api_key: process.env.SERPAPI_KEY,
  });

  const res = await fetch(`${SERPAPI_URL}?${params.toString()}`);

  let body = null;
  try {
    body = await res.json();
  } catch {}

  if (!res.ok || body?.error) {
    const message = body?.error || `SerpApi HTTP ${res.status}`;
    const err = new Error(message);
    err.status = res.status;
    // Out of searches / rate limited
    err.quotaExceeded =
      res.status === 429 || /out of searches|run out|limit/i.test(message);
    // Wrong or missing key
    err.badKey = res.status === 401 || /invalid api key|api_key/i.test(message);
    // Google simply had nothing for this page (not a real failure)
    err.noResults = /hasn't returned any results/i.test(message);
    throw err;
  }

  return body;
}

export async function rankTracker(keyword, targetDomain) {
  try {
    if (!process.env.SERPAPI_KEY) {
      return {
        success: false,
        fatal: true,
        error: "SERPAPI_KEY is missing in your .env file",
      };
    }

    const cleanTarget = normalizeDomain(targetDomain);
    const allResults = [];
    let found = null;

    for (let gPage = 0; gPage < MAX_PAGES; gPage++) {
      let body;
      try {
        body = await fetchSerpPage(keyword, gPage * 10);
      } catch (err) {
        if (err.noResults) break; // end of results, keep what we have
        throw err;
      }

      const organic = body.organic_results || [];
      if (!organic.length) break;

      for (const item of organic) {
        if (!item.link) continue;

        let domain = "";
        try {
          domain = new URL(item.link).hostname.replace(/^www\./, "");
        } catch {
          continue;
        }

        const result = {
          url: item.link,
          domain,
          title: item.title || "",
          snippet: (item.snippet || "").substring(0, 300),
          position: allResults.length + 1,
        };
        allResults.push(result);

        if (!found && domainMatches(domain, cleanTarget)) {
          found = { ...result, page: gPage + 1 };
        }
      }

      if (found) break;
    }

    const competitors = allResults
      .filter((r) => !domainMatches(r.domain, cleanTarget))
      .slice(0, 10);

    return {
      success: true,
      data: {
        keyword,
        targetDomain,
        position: found?.position || null,
        page: found?.page || null,
        title: found?.title || "",
        snippet: found?.snippet || "",
        competitors,
        totalResultsScanned: allResults.length,
      },
    };
  } catch (error) {
    console.error("Rank check error:", error.message);
    return {
      success: false,
      error: error.message,
      quotaExceeded: !!error.quotaExceeded,
      fatal: !!error.badKey || !!error.quotaExceeded,
    };
  }
}