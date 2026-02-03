export const initGA = (measurementId) => {
    if (!measurementId) {
        console.log('GA4: Measurement ID не указан. Аналитика отключена (режим разработки).');
        return;
    }

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', measurementId);

    console.log(`GA4: Инициализирован с ID ${measurementId}`);
};

export const trackEvent = (eventName, params = {}) => {
    if (window.gtag) {
        window.gtag('event', eventName, params);
    } else {
        console.log(`GA4 Событие: ${eventName}`, params);
    }
};
