document.getElementById("readPage").addEventListener("click", async () => {
  const output = document.getElementById("output");
  output.textContent = "Reading...";

  // 1. Get the current active tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  // 2. Inject a script into that tab to read its text
  const results = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => document.body.innerText
  });

  // 3. Show the result
  const pageText = results[0].result;
  output.textContent = pageText.slice(0, 2000) || "(no text found)";
});