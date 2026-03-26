if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => {
                console.log('SW Registered for Exp 12');

                // --- Background Sync Implementation ---
                document.getElementById('sync-btn').addEventListener('click', () => {
                    if ('SyncManager' in window) {
                        reg.sync.register('order-sync')
                            .then(() => {
                                document.getElementById('sync-status').innerText = 'Sync registered! It will run when online.';
                            })
                            .catch(err => console.error('Sync failed', err));
                    } else {
                        alert('Background Sync not supported in this browser.');
                    }
                });

                // --- Push Notification Implementation ---
                document.getElementById('push-btn').addEventListener('click', () => {
                    Notification.requestPermission().then(permission => {
                        if (permission === 'granted') {
                            console.log('Notification permission granted.');
                            // In a real app, you would subscribe to a push service here
                        }
                    });
                });
            })
            .catch(err => console.log('SW Registration failed', err));
    });
}
