document.addEventListener('DOMContentLoaded', () => {
    const runBtn = document.getElementById('run-checks');
    const badge = document.getElementById('overall-badge');

    async function checkUrl(url) {
        try {
            const response = await fetch(url, { mode: 'no-cors' });
            return true; // If we get here without error, it's likely reachable
        } catch (e) {
            return false;
        }
    }

    function updateRow(type, success) {
        const row = document.querySelector(`tr[data-check="${type}"]`);
        const dot = row.querySelector('.status-dot');
        const text = row.querySelector('.status-text');

        dot.className = 'status-dot ' + (success ? 'success' : 'error');
        text.textContent = success ? 'Success' : 'Failed';
        text.style.color = success ? '#22c55e' : '#ef4444';
        
        return success;
    }

    runBtn.addEventListener('click', async () => {
        runBtn.disabled = true;
        runBtn.textContent = 'Checking...';
        
        const baseUrl = 'http://localhost:8080/rama';
        
        // 1. Check Server Root
        const serverOk = await checkUrl('http://localhost:8080');
        updateRow('server', serverOk);

        // 2. Check App Main Page
        const appOk = await checkUrl(`${baseUrl}/books.html`);
        updateRow('app', appOk);

        // 3. Check CSS
        const cssOk = await checkUrl(`${baseUrl}/css/style.css`);
        updateRow('css', cssOk);

        // Final Badge
        if (serverOk && appOk && cssOk) {
            badge.textContent = 'Status: PASS';
            badge.className = 'overall-status pass';
        } else {
            badge.textContent = 'Status: FAIL';
            badge.className = 'overall-status fail';
        }

        runBtn.disabled = false;
        runBtn.textContent = 'Run Checks';
    });
});
