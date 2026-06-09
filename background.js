const ALARM_NAME = "checkLocation";
const ALARM_PERIOD_MINUTES = 1;

async function fetchLocation() {
    const response = await fetch("https://freeipapi.com/api/json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
}

function getFlagUrl(countryCode) {
    return `https://flagcdn.com/w80/${countryCode.toLowerCase()}.png`;
}

async function flagToImageData(countryCode) {
    const response = await fetch(`https://flagcdn.com/w20/${countryCode.toLowerCase()}.png`);
    const blob = await response.blob();
    const bitmap = await createImageBitmap(blob);

    const size = 20;
    const flagH = Math.round((bitmap.height / bitmap.width) * size);
    const y = Math.round((size - flagH) / 2);
    const canvas = new OffscreenCanvas(size, size);
    const ctx = canvas.getContext("2d");
    ctx.drawImage(bitmap, 0, y, size, flagH);
    return ctx.getImageData(0, 0, size, size);
}

async function updateIcon() {
    try {
        const data = await fetchLocation();

        const countryCode = data.countryCode;
        const countryName = data.countryName;
        const flagUrl = getFlagUrl(countryCode);

        await chrome.storage.local.set({
            country: countryName,
            countryCode,
            ip: data.ipAddress,
            flagUrl,
            lastUpdated: Date.now(),
            error: null,
        });

        const imageData = await flagToImageData(countryCode);

        await chrome.action.setIcon({ imageData });

        await chrome.action.setTitle({
            title: `${countryName} (${countryCode})\n${data.ipAddress}`,
        });
    } catch (err) {
        console.error("[Where Am I] Failed to update icon:", err);
        await chrome.storage.local.set({ error: err.message });
    }
}

chrome.runtime.onInstalled.addListener(() => {
    chrome.alarms.create(ALARM_NAME, { periodInMinutes: ALARM_PERIOD_MINUTES });
    updateIcon();
});

chrome.runtime.onStartup.addListener(() => {
    updateIcon();
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === ALARM_NAME) updateIcon();
});

self.addEventListener("online", () => updateIcon());

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message.type === "refresh") {
        updateIcon().then(() => sendResponse({ ok: true }));
        return true; // keep channel open for async response
    }
});
