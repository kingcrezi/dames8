/* ==========================================================================
   Dames8.com Easy Settings
   Change your Vinted store link in ONE place below and it updates everywhere!
   ========================================================================== */
const DAMES8_CONFIG = {
    // Your official Vinted store URL
    vintedUrl: "https://www.vinted.be/member/54316112-dames8",

    // Email split into two parts so automated spam bots cannot easily harvest it
    emailUser: "info",
    emailDomain: "dames8.com"
};

window.addEventListener("DOMContentLoaded", () => {
    // 1. Apply the Vinted store URL to every Vinted button/link on the page
    document.querySelectorAll("[data-vinted-link]").forEach(link => {
        link.setAttribute("href", DAMES8_CONFIG.vintedUrl);
    });

    // 2. Build the clickable email address safely in the browser
    const fullEmail = `${DAMES8_CONFIG.emailUser}@${DAMES8_CONFIG.emailDomain}`;
    const mailtoHref = `mailto:${fullEmail}?subject=${encodeURIComponent("Richiesta informazioni / Inquiry - Dames8.com")}`;

    document.querySelectorAll("[data-email-link]").forEach(link => {
        link.setAttribute("href", mailtoHref);
        if (link.hasAttribute("data-email-text")) {
            link.textContent = fullEmail;
        }
    });

    // 3. One-click "Copy Email" helper
    const copyBtn = document.getElementById("copyEmailBtn");
    const feedback = document.getElementById("copyFeedback");
    if (copyBtn && feedback) {
        copyBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(fullEmail);
                feedback.textContent = "✓ Email copiata! / Email copied to clipboard!";
            } catch {
                feedback.textContent = `Email: ${fullEmail}`;
            }
            setTimeout(() => {
                feedback.textContent = "";
            }, 3500);
        });
    }

    // 4. Keep copyright year up to date
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});
