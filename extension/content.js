console.log("Content script loaded");

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "scrape") {
    console.log("Scrape request received");

    let comments = [];
    document.querySelectorAll("#content-text").forEach(el => {
      comments.push(el.innerText);
    });

    console.log("Comments found:", comments.length);
    sendResponse({ comments });
  }
});
