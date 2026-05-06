document.addEventListener('DOMContentLoaded', () => {
    // 1. Update Server Time
    const timeDisplay = document.getElementById('server-time');
    function updateTime() {
        const now = new Date();
        timeDisplay.textContent = `Server Time: ${now.toLocaleTimeString()}`;
    }
    updateTime();
    setInterval(updateTime, 1000);

    // 2. Display URL Path Info
    const locationInfo = document.getElementById('location-info');
    locationInfo.textContent = `URL: ${window.location.href}`;

    // 3. Server Detection Badge
    const badge = document.getElementById('server-badge');
    
    // Check if hosted on localhost:8080
    if (window.location.hostname === 'localhost' && window.location.port === '8080') {
        badge.textContent = '✓ Served via Tomcat';
        badge.classList.add('online');
    } else {
        badge.textContent = '⚠ Not on Tomcat (Local File)';
        badge.classList.remove('online');
    }
});
