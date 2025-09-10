document.addEventListener('DOMContentLoaded', async () => {
    const btn = document.getElementById('toggleBtn');
    const status = document.getElementById('status');

    async function queryActiveTab() {
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        return tabs && tabs[0];
    }

    function setUnavailableUI() {
        btn.textContent = 'Unavailable';
        btn.disabled = true;
        btn.style.background = '#9ca3af'; // gray
        btn.style.cursor = 'not-allowed';
        status.textContent = 'Status: Unavailable for this site';
    }

    function setActiveUI(applied) {
        btn.disabled = false;
        btn.style.background = applied ? '#dc2626' : '#2563eb'; // red for remove, blue for apply
        btn.style.cursor = 'pointer';
        btn.textContent = applied ? 'Remove Sans-serif' : 'Make Sans-serif';
        status.textContent = applied ? 'Status: Sans-serif applied' : 'Status: not applied';
    }

    async function updateUI() {
        const tab = await queryActiveTab();
        if (!tab) {
            setUnavailableUI();
            return;
        }

        chrome.tabs.sendMessage(tab.id, { action: 'status' }, (resp) => {
            if (chrome.runtime.lastError || !resp) {
                setUnavailableUI();
                return;
            }
            setActiveUI(resp.status === 'applied');
        });
    }

    btn.addEventListener('click', async () => {
        const tab = await queryActiveTab();
        if (!tab) {
            setUnavailableUI();
            return;
        }

        chrome.tabs.sendMessage(tab.id, { action: 'toggle' }, (resp) => {
            if (chrome.runtime.lastError || !resp) {
                setUnavailableUI();
                return;
            }
            setActiveUI(resp.status === 'applied');
        });
    });

    updateUI();
});
