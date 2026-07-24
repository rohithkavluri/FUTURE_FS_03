/* 
   Spice Garden Restaurant - Reservation Form Logic
   Handles real-time inputs validation and interactive success confirmation modal popup
*/

document.addEventListener("DOMContentLoaded", () => {
    const rastaurentForm = document.getElementById("reservation-form");
    const modalOverlay = document.getElementById("modal-overlay");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    
    if (rastaurentForm && modalOverlay) {
        
        // Define Form Fields
        const fields = {
            name: {
                el: document.getElementById("res-name"),
                validate: (val) => val.trim().length >= 3,
                errorMsg: "Name must be at least 3 characters long."
            },
            email: {
                el: document.getElementById("res-email"),
                validate: (val) => {
                    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    return regex.test(val.trim());
                },
                errorMsg: "Please enter a valid email address."
            },
            phone: {
                el: document.getElementById("res-phone"),
                validate: (val) => {
                    // Match numbers with optional +, spacing, and min 10 digits
                    const cleanVal = val.replace(/\D/g, '');
                    return cleanVal.length >= 10;
                },
                errorMsg: "Please enter a valid phone number (min 10 digits)."
            },
            date: {
                el: document.getElementById("res-date"),
                validate: (val) => {
                    if (!val) return false;
                    const selectedDate = new Date(val);
                    const today = new Date();
                    // Set both to midnight to allow bookings today
                    selectedDate.setHours(0, 0, 0, 0);
                    today.setHours(0, 0, 0, 0);
                    return selectedDate >= today;
                },
                errorMsg: "Booking date must be today or in the future."
            },
            time: {
                el: document.getElementById("res-time"),
                validate: (val) => val.trim() !== "",
                errorMsg: "Please select a booking time."
            },
            guests: {
                el: document.getElementById("res-guests"),
                validate: (val) => {
                    const num = parseInt(val, 10);
                    return !isNaN(num) && num >= 1 && num <= 20;
                },
                errorMsg: "Guests number must be between 1 and 20."
            }
        };

        // Set minimum date picker input to today's date dynamically
        const todayStr = new Date().toISOString().split("T")[0];
        if (fields.date.el) {
            fields.date.el.setAttribute("min", todayStr);
        }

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

        // Real-time input listener checks
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            if (!field.el) return;

            // Trigger validation on input blur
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
        rastaurentForm.addEventListener("submit", (e) => {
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
                // Collect input values
                const name = fields.name.el.value;
                const email = fields.email.el.value;
                const date = fields.date.el.value;
                const time = fields.time.el.value;
                const guests = fields.guests.el.value;

                // Format booking date nicely
                const formattedDate = new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                });

                // Populate success modal summary block
                document.getElementById("modal-summary-name").textContent = name;
                document.getElementById("modal-summary-date").textContent = formattedDate;
                document.getElementById("modal-summary-time").textContent = formatTime12h(time);
                document.getElementById("modal-summary-guests").textContent = `${guests} Guests`;

                // Display custom confirm dialog modal
                modalOverlay.classList.add("active");
                document.body.style.overflow = "hidden"; // freeze viewport

                // Reset form fields
                rastaurentForm.reset();
            }
        });

        // Close modal actions
        if (modalCloseBtn) {
            modalCloseBtn.addEventListener("click", () => {
                modalOverlay.classList.remove("active");
                document.body.style.overflow = ""; // unlock viewport
            });
        }

        // Close modal when clicking dark backdrop area
        modalOverlay.addEventListener("click", (e) => {
            if (e.target === modalOverlay) {
                modalOverlay.classList.remove("active");
                document.body.style.overflow = "";
            }
        });
    }
});

// Helper: convert 24hr string "19:00" to 12hr "7:00 PM"
function formatTime12h(timeString) {
    if (!timeString) return "";
    const [hoursStr, minutesStr] = timeString.split(":");
    let hours = parseInt(hoursStr, 10);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // hour 0 should be 12
    return `${hours}:${minutesStr} ${ampm}`;
}
