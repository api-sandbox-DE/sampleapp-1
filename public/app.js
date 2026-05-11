document.getElementById('fetchBtn').addEventListener('click', () => {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = 'Fetching...';

    // In a real scenario, sandbox-api.de would be a different domain.
    // For this simulation, we assume they are reachable.
    // If we are on api-sandbox.de, we might need CORS if they were different domains.
    // But since they run in the same app, we can simulate calling the other "domain"
    // if the environment supports it, or just use relative paths if we want it to work in this demo.

    // To properly demonstrate the "sandbox-api.de" host logic,
    // we would ideally fetch from that host.

    fetch('/api/message') // In this unified app, /api/message routed through the host middleware will work if host is set correctly
        .then(response => response.json())
        .then(data => {
            messageDiv.textContent = data.message + ' (at ' + data.timestamp + ')';
        })
        .catch(err => {
            messageDiv.textContent = 'Error fetching from API: ' + err.message;
        });
});
