function useAnalytics() {
  function trackEvent(eventName, params = {}) {
    if (window.gtag) {
      window.gtag("event", eventName, params);
    } else {
      console.log("Analytics Event:", eventName, params);
    }
  }

  return { trackEvent };
}

export default useAnalytics;