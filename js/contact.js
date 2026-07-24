/* 
   Spice Garden Restaurant - Contact Form Logic
   Handles contact form validation and triggers beautiful toast status notifications
*/

document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contact-form");
    
    if (contactForm) {
        
        // Define Validation Rules
        const fields = {
            name: {
                el: document.getElementById("con-name"),
                validate: (val) => val.trim().length >= 3,
                errorMsg: "Name must be at least 3 characters long."
            },
            email: {
                el: document.getElementById("con-email"),
                validate: (val) => {
                    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return regex.test(val.trim());
                },
                errorMsg: "Please enter a valid email address."
            },
            subject: {
                el: document.getElementById("con-subject"),
                validate: (val) => val.trim().length >= 4,
                errorMsg: "Subject must be at least 4 characters long."
            },
            message: {
                el: document.getElementById("con-message"),
                validate: (val) => val.trim().length >= 10,
                errorMsg: "Message must be at least 10 characters long."
            }
        };

        // Helper to mark input field validity
        const showFieldError = (fieldKey, isValid) => {
            const field = fields[fieldKey];
            if (!field.el) return;

            let feedbackEl = field.el.parentElement.querySelector(".invalid-feedback");
            
            // Create feedback element if missing
            if (!feedbackEl) {
                feedbackEl = document.createElement("div");
                feedbackEl.classList.add("invalid-feedback");
                feedbackEl.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${field.errorMsg}`;
                field.el.parentElement.appendChild(feedbackEl);
            }

            if (isValid) {
                field.el.classList.remove("invalid");
                feedbackEl.style.display = "none";
            } else {
                field.el.classList.add("invalid");
                feedbackEl.style.display = "flex";
            }
        };

        // Real-time input checking listeners
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            if (!field.el) return;

            // Validate on input blur
            field.el.addEventListener("blur", () => {
                const isValid = field.validate(field.el.value);
                showFieldError(key, isValid);
            });

            // Clean errors on typing
            field.el.addEventListener("input", () => {
                field.el.classList.remove("invalid");
                const feedbackEl = field.el.parentElement.querySelector(".invalid-feedback");
                if (feedbackEl) feedbackEl.style.display = "none";
            });
        });

        // Form Submit Handler
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            let isFormValid = true;
            
            // Validate all fields
            Object.keys(fields).forEach(key => {
                const field = fields[key];
                if (!field.el) return;
                
                const isValid = field.validate(field.el.value);
                showFieldError(key, isValid);
                
                if (!isValid) {
                    isFormValid = false;
                }
            });

            if (isFormValid) {
                // Show Success Toast Notification
                showToast("Thank you! Your message has been sent successfully. We will get back to you shortly.", "success");
                
                // Reset form fields
                contactForm.reset();
            }
        });
    }
    
    // ==========================================
    // Custom Toast Notification System
    // ==========================================
    function showToast(message, type = "success") {
        // Find or create toast container
        let toastContainer = document.getElementById("toast-container");
        if (!toastContainer) {
            toastContainer = document.createElement("div");
            toastContainer.id = "toast-container";
            toastContainer.classList.add("toast-container");
            document.body.appendChild(toastContainer);
        }

        // Create Toast element
        const toast = document.createElement("div");
        toast.classList.add("toast", `toast-${type}`);
        
        // Icon matching toast type
        const iconHTML = type === "success" 
            ? '<i class="fa-solid fa-circle-check"></i>' 
            : '<i class="fa-solid fa-circle-exclamation"></i>';
            
        toast.innerHTML = `
            ${iconHTML}
            <div class="toast-content">${message}</div>
        `;
        
        toastContainer.appendChild(toast);
        
        // Slide-in animation trigger
        setTimeout(() => {
            toast.classList.add("show");
        }, 100);
        
        // Remove toast after 4 seconds (includes slide-out time)
        setTimeout(() => {
            toast.classList.remove("show");
            // Remove from DOM after transition completes
            setTimeout(() => {
                toast.remove();
            }, 400);
        }, 4000);
    }
});
