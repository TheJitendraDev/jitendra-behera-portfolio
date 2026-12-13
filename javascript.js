const menuToggle = document.getElementById("menuToggle");
const closeMenu = document.getElementById("closeMenu");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

function setMenu(open) {

  if (!menuToggle || !navLinks) return;

  navLinks.classList.toggle("open", open);

  menuToggle.setAttribute(
    "aria-expanded",
    String(open)
  );

  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation"
  );

  document.body.classList.toggle("menu-open", open);

}

// Open mobile menu
if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    setMenu(true);
  });
}

// Close mobile menu
if (closeMenu) {
  closeMenu.addEventListener("click", () => {
    setMenu(false);
    menuToggle.focus();
  });
}

// Close menu after clicking navigation links
navItems.forEach((link) => {

  link.addEventListener("click", () => {
    setMenu(false);
  });

});

// Close menu using Escape key
document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    setMenu(false);
  }

});




const sections = document.querySelectorAll(
  "header[id], main section[id]"
);

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(

    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          navItems.forEach((link) => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") ===
              `#${entry.target.id}`
            );

          });

        }

      });

    },

    {
      rootMargin: "-35% 0px -55% 0px"
    }

  );

  sections.forEach((section) => {
    observer.observe(section);
  });

}




const yearElement = document.getElementById("year");

if (yearElement) {

  yearElement.textContent =
    new Date().getFullYear();

}




const contactForm =
  document.getElementById("contactForm");

const formStatus =
  document.getElementById("formStatus");

const submitBtn =
  document.getElementById("submitBtn");

if (contactForm && formStatus && submitBtn) {

  contactForm.addEventListener(
    "submit",
    async (event) => {

      // Prevent normal page reload
      event.preventDefault();

      // Prevent multiple submissions
      if (submitBtn.disabled) return;

      const originalButtonText =
        submitBtn.innerHTML;

      // Clear previous status
      formStatus.textContent = "";
      formStatus.className = "form-status";

      // Show sending state
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

      try {

        // Submit form to Formspree
        const response = await fetch(
          "https://formspree.io/f/moewddeo",
          {
            method: "POST",

            body: new FormData(contactForm),

            headers: {
              "Accept": "application/json"
            }
          }
        );

        // Read Formspree response
        const result = await response.json();

        if (response.ok) {

          // SUCCESS MESSAGE
          formStatus.textContent =
            "Message sent successfully! Thank you for contacting me.";

          formStatus.classList.add("success");

          // Reset form after successful submission
          contactForm.reset();

        } else {

          // FORM VALIDATION OR SERVER ERROR
          const errorMessage =
            result.errors
              ?.map((error) => error.message)
              .join(", ") ||
            "Unable to send your message. Please try again.";

          formStatus.textContent = errorMessage;

          formStatus.classList.add("error");

          console.error(
            "Formspree error:",
            result
          );

        }

      } catch (error) {

        // NETWORK ERROR
        formStatus.textContent =
          "Network error. Please check your internet connection and try again.";

        formStatus.classList.add("error");

        console.error(
          "Contact form error:",
          error
        );

      } finally {

        // Restore original button
        submitBtn.disabled = false;

        submitBtn.innerHTML =
          originalButtonText;

      }

    }
  );

}



