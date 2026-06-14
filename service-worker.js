async function rebuildRules() {
  const data = await chrome.storage.sync.get({ blockedDomains: [] });
  const domains = data.blockedDomains || [];

  const existing = await chrome.declarativeNetRequest.getDynamicRules();

  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: existing.map(r => r.id),
    addRules: domains.map((domain, index) => ({
      id: index + 1,
      priority: 1,
      action: {
        type: "redirect",
        redirect: { extensionPath: "/blocked.html" }
      },
      condition: {
        requestDomains: [domain],
        resourceTypes: ["main_frame"]
      }
    }))
  });
}

chrome.runtime.onInstalled.addListener(rebuildRules);
chrome.runtime.onStartup.addListener(rebuildRules);

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes.blockedDomains) {
    rebuildRules();
  }
});