// This app has moved to ctrh-org.github.io. A visitor who installed it here still has its
// worker answering page loads from cache, so the redirect page next to this file never
// loads for them. The browser fetches this file on their next visit, installs it in place
// of the old worker, and this worker deletes the old caches, unregisters itself and
// reloads the page, which then loads the redirect.
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
    event.waitUntil(
        (async () => {
            const keys = await caches.keys();
            await Promise.all(
                keys.filter((key) => key.startsWith("ctrdxeditor-")).map((key) => caches.delete(key)),
            );
            await self.registration.unregister();
            const windows = await self.clients.matchAll({ type: "window" });
            for (const client of windows) {
                client.navigate(client.url);
            }
        })(),
    );
});
