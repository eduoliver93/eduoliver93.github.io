(function () {
    var banner = document.querySelector("[data-cookie-banner]");
    var acceptButton = banner && banner.querySelector("[data-cookie-accept]");
    var rejectButton = banner && banner.querySelector("[data-cookie-reject]");
    var settingsButton = document.querySelector("[data-cookie-settings]");
    var consentKey = "eduoliver93-analytics-consent";
    var measurementId = "G-WDDHL2YWGB";

    if (!banner || !acceptButton || !rejectButton || !settingsButton) {
        throw new Error("Cookie consent interface is missing a required element.");
    }

    function loadAnalytics() {
        if (window.__portfolioAnalyticsLoaded) {
            return;
        }

        window.__portfolioAnalyticsLoaded = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () {
            window.dataLayer.push(arguments);
        };
        window.gtag("js", new Date());
        window.gtag("config", measurementId);

        var script = document.createElement("script");
        script.async = true;
        script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
        script.onerror = function () {
            window.__portfolioAnalyticsLoaded = false;
            console.error("Google Analytics could not be loaded.");
        };
        document.head.appendChild(script);
    }

    function saveChoice(choice) {
        window.localStorage.setItem(consentKey, choice);
        banner.hidden = true;

        if (choice === "accepted") {
            loadAnalytics();
        } else if (window.gtag) {
            window.gtag("consent", "update", { analytics_storage: "denied" });
        }
    }

    var savedChoice = window.localStorage.getItem(consentKey);
    if (savedChoice === "accepted") {
        loadAnalytics();
    } else if (savedChoice !== "rejected") {
        banner.hidden = false;
    }

    acceptButton.addEventListener("click", function () {
        saveChoice("accepted");
    });

    rejectButton.addEventListener("click", function () {
        saveChoice("rejected");
    });

    settingsButton.addEventListener("click", function () {
        banner.hidden = false;
    });
})();
