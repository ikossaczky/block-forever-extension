async function load() {
  const data = await chrome.storage.sync.get({ blockedDomains: [] });
  document.getElementById("domains").value =
    data.blockedDomains.join("\n");
}

async function save() {
  const domains = document.getElementById("domains").value
    .split("\n")
    .map(x => x.trim().toLowerCase())
    .filter(Boolean);

  await chrome.storage.sync.set({ blockedDomains: domains });

  const status = document.getElementById("status");
  status.textContent = "Saved";
  setTimeout(() => status.textContent = "", 1500);
}

document.getElementById("save").addEventListener("click", save);
load();