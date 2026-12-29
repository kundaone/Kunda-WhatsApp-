// KundaOne Firebase Cloud Messaging Service Worker (kundaone-6c532)
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyDummyOrOverrideFromApp",
  authDomain: "kundaone-6c532.firebaseapp.com",
  databaseURL: "https://kundaone-6c532-default-rtdb.firebaseio.com",
  projectId: "kundaone-6c532",
  storageBucket: "kundaone-6c532.appspot.com",
  messagingSenderId: "850683101658",
  appId: "1:850683101658:web:kundaone"
});

try {
  const messaging = firebase.messaging();
  messaging.onBackgroundMessage((payload) => {
    const notif = (payload && payload.notification) || {};
    const data = (payload && payload.data) || {};
    const title = notif.title || data.title || "KundaOne Update";
    const options = {
      body: notif.body || data.body || "You have a new order or delivery update.",
      icon: notif.icon || "./icon-192.png",
      badge: "./icon-192.png",
      data: data,
      tag: data.tag || "kundaone-notif",
      renotify: true
    };
    self.registration.showNotification(title, options);
  });
} catch (err) {
  console.warn("KundaOne FCM background messaging not supported:", err);
}

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || "./";
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          client.navigate(targetUrl);
          return client.focus();
        }
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
