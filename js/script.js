// Select the mobile menu button
const menuBtn = document.querySelector("#menu-btn");

// Select the mobile navigation menu
const mobileMenu = document.querySelector("#mobile-menu");

// Open and close the mobile menu
menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");

    const isExpanded = menuBtn.getAttribute("aria-expanded") === "true";

    menuBtn.setAttribute("aria-expanded", String(!isExpanded));
});

// Close the mobile menu after clicking a navigation link
const mobileLinks = mobileMenu.querySelectorAll("a");

mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// Automatically update the footer year
document.querySelector("#year").textContent = new Date().getFullYear();


// ========================================
// 3. CONTACT FORM - LOCAL STORAGE
// ========================================

// Select the contact form and its fields
const contactForm = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");

// Unique name used to identify the saved draft
const STORAGE_KEY = "olivierContactDraft";

// Check that the form and all fields exist
if (
    contactForm &&
    nameInput &&
    emailInput &&
    subjectInput &&
    messageInput
) {

    // Save the form information
    function saveDraft() {

        const draft = {
            name: nameInput.value,
            email: emailInput.value,
            subject: subjectInput.value,
            message: messageInput.value
        };

        const isEmpty = Object.values(draft).every(
            (value) => value.trim() === ""
        );

        try {

            if (isEmpty) {
                localStorage.removeItem(STORAGE_KEY);
                return;
            }

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(draft)
            );

        } catch (error) {
            console.error("Unable to save draft:", error);
        }
    }


    // Restore previously saved information
    function restoreDraft() {

        try {

            const savedDraft = localStorage.getItem(STORAGE_KEY);

            if (!savedDraft) return;

            const draft = JSON.parse(savedDraft);

            nameInput.value = draft.name || "";
            emailInput.value = draft.email || "";
            subjectInput.value = draft.subject || "";
            messageInput.value = draft.message || "";

        } catch (error) {
            console.error("Unable to restore draft:", error);
        }
    }


    // Automatically save whenever the visitor types
    contactForm.addEventListener("input", saveDraft);


    // Prevent submission until email delivery is configured
    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

    });


    // Restore the saved draft when the page loads
    restoreDraft();

}
