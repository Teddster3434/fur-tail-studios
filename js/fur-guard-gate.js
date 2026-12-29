"use strict";

/* =====================================================
   FUR-GUARD V2.0
   WEBSITE-WIDE SECURITY GATE
   WOLF-TAIL STUDIOS
   ===================================================== */

(() => {

    const STORAGE_KEY = "furGuardExpiry";

    const VERIFICATION_DURATION =
        30 * 24 * 60 * 60 * 1000;

    const currentScript = document.currentScript;

    if (!currentScript) {
        console.error(
            "Fur-Guard: Unable to locate security script."
        );

        return;
    }

    const securityPage = new URL(
        "../fur-guard.html",
        currentScript.src
    );

    let expiry = 0;

    try {
        expiry = Number(
            localStorage.getItem(STORAGE_KEY)
        );
    } catch (error) {
        console.error(
            "Fur-Guard: Local storage unavailable.",
            error
        );
    }

    const now = Date.now();

    const verificationValid =
        Number.isFinite(expiry) &&
        expiry > now &&
        expiry <= now + VERIFICATION_DURATION + 60000;

    if (verificationValid) {
        console.log(
            "Fur-Guard: Existing verification valid."
        );

        return;
    }

    console.log(
        "Fur-Guard: Verification required."
    );

    securityPage.searchParams.set(
        "return",
        window.location.href
    );

    window.location.replace(securityPage.href);

})();
