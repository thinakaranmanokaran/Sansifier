(() => {
    const STYLE_ID = 'sansifier-style';

    function applySans() {
        if (document.getElementById(STYLE_ID)) return false;
        const style = document.createElement('style');
        style.id = STYLE_ID;
        style.textContent = `
      html, body, body * {
        font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
      }
    `;
        (document.head || document.documentElement).appendChild(style);
        return true;
    }

    function removeSans() {
        const el = document.getElementById(STYLE_ID);
        if (!el) return false;
        el.remove();
        return true;
    }

    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        if (!message?.action) return;

        if (message.action === 'apply') {
            const ok = applySans();
            sendResponse({ status: ok ? 'applied' : 'already_applied' });
        } else if (message.action === 'remove') {
            const ok = removeSans();
            sendResponse({ status: ok ? 'removed' : 'not_found' });
        } else if (message.action === 'toggle') {
            const removed = removeSans();
            if (removed) sendResponse({ status: 'removed' });
            else {
                applySans();
                sendResponse({ status: 'applied' });
            }
        } else if (message.action === 'status') {
            const applied = !!document.getElementById(STYLE_ID);
            sendResponse({ status: applied ? 'applied' : 'not_applied' });
        }

        return true;
    });
})();
