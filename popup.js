function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

async function render() {
    const data = await chrome.storage.local.get(["country", "countryCode", "ip", "flagUrl", "lastUpdated", "error"]);

    const flagEl = document.getElementById("flag");
    const countryEl = document.getElementById("country");
    const countryCodeEl = document.getElementById("country-code");
    const ipEl = document.getElementById("ip");
    const lastUpdatedEl = document.getElementById("last-updated");
    const errorEl = document.getElementById("error");

    errorEl.textContent = data.error || "";

    if (data.country) {
        countryEl.textContent = data.country;
        countryCodeEl.textContent = data.countryCode || "";
        ipEl.textContent = data.ip || "";
        lastUpdatedEl.textContent = data.lastUpdated ? `Updated at ${formatTime(data.lastUpdated)}` : "";

        if (data.flagUrl) {
            flagEl.src = data.flagUrl;
            flagEl.classList.remove("hidden");
        }
    } else if (!data.error) {
        countryEl.textContent = "Detecting...";
    } else {
        countryEl.textContent = "Unknown";
    }
}

document.getElementById("refresh").addEventListener("click", async () => {
    const btn = document.getElementById("refresh");
    btn.disabled = true;
    btn.textContent = "Updating...";

    try {
        await chrome.runtime.sendMessage({ type: "refresh" });
        await render();
    } finally {
        btn.disabled = false;
        btn.textContent = "Refresh";
    }
});

render();
