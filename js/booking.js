/* =========================================================
   AURELIA — BOUTIQUE HOTEL
   Booking System JavaScript
========================================================= */

"use strict";


/* =========================================================
   01. ROOM DATABASE
========================================================= */

const bookingRooms = {
    "deluxe-room": {
        id: "deluxe-room",
        name: "Deluxe Room",
        category: "COMFORT & ELEGANCE",
        size: 32,
        capacity: 2,
        image: "images/room-deluxe.webp"
    },

    "sea-view-suite": {
        id: "sea-view-suite",
        name: "Sea View Suite",
        category: "SPACE & SERENITY",
        size: 48,
        capacity: 3,
        image: "images/room-suite.webp"
    },

    "private-villa": {
        id: "private-villa",
        name: "Private Villa",
        category: "PRIVACY & INDULGENCE",
        size: 76,
        capacity: 4,
        image: "images/room-villa.webp"
    }
};


/* =========================================================
   02. INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    initBookingPage();
});


function initBookingPage() {
    const elements = getBookingElements();

    if (!elements.form || !elements.roomSelect) {
        return;
    }

    const params = new URLSearchParams(window.location.search);

    const initialRoomId = params.get("room");

    if (initialRoomId && bookingRooms[initialRoomId]) {
        elements.roomSelect.value = initialRoomId;
    }

    initBookingForm(elements, params);
    updateBookingSummary(elements);
    initSummaryUpdates(elements);
}


/* =========================================================
   03. GET PAGE ELEMENTS
========================================================= */

function getBookingElements() {
    return {
        form: document.getElementById("booking-form"),

        roomSelect: document.getElementById("booking-room"),
        checkIn: document.getElementById("booking-checkin"),
        checkOut: document.getElementById("booking-checkout"),
        guests: document.getElementById("booking-guests"),

        firstName: document.getElementById("booking-first-name"),
        lastName: document.getElementById("booking-last-name"),
        email: document.getElementById("booking-email"),
        phone: document.getElementById("booking-phone"),
        country: document.getElementById("booking-country"),
        requests: document.getElementById("booking-requests"),
        terms: document.getElementById("booking-terms"),

        capacityNote: document.getElementById(
            "booking-capacity-note"
        ),

        message: document.getElementById(
            "booking-form-message"
        ),

        submitButton: document.getElementById(
            "booking-submit"
        ),

        summaryImage: document.getElementById(
            "booking-summary-image"
        ),

        summaryCategory: document.getElementById(
            "booking-summary-category"
        ),

        summaryRoom: document.getElementById(
            "booking-summary-room"
        ),

        summarySize: document.getElementById(
            "booking-summary-size"
        ),

        summaryCheckIn: document.getElementById(
            "booking-summary-checkin"
        ),

        summaryCheckOut: document.getElementById(
            "booking-summary-checkout"
        ),

        summaryGuests: document.getElementById(
            "booking-summary-guests"
        ),

        summaryNights: document.getElementById(
            "booking-summary-nights"
        ),

        progressSection: document.querySelector(
            ".booking-progress-section"
        ),

        successSection: document.getElementById(
            "booking-success"
        ),

        successMessage: document.getElementById(
            "booking-success-message"
        ),

        reference: document.getElementById(
            "booking-reference"
        ),

        mainSection: document.getElementById(
            "booking-main"
        )
    };
}


/* =========================================================
   04. DATE HELPERS
========================================================= */

function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


function parseBookingDate(value) {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return null;
    }

    const [year, month, day] = value.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }

    return date;
}


function addBookingDays(date, days) {
    const result = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    result.setDate(result.getDate() + days);

    return result;
}


function formatBookingDate(value) {
    const date = parseBookingDate(value);

    if (!date) {
        return "Select date";
    }

    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    }).format(date);
}


function calculateNights(checkIn, checkOut) {
    const start = parseBookingDate(checkIn);
    const end = parseBookingDate(checkOut);

    if (!start || !end || end <= start) {
        return null;
    }

    const difference = end.getTime() - start.getTime();

    return Math.round(difference / 86400000);
}


/* =========================================================
   05. INITIALIZE BOOKING FORM
========================================================= */

function initBookingForm(elements, params) {
    const today = getLocalDateString();

    elements.checkIn.min = today;
    elements.checkOut.min = today;

    setupInitialBookingDates(elements, params);
    updateGuestOptions(elements);

    elements.roomSelect.addEventListener("change", () => {
        clearBookingMessage(elements);
        updateGuestOptions(elements);
        updateBookingSummary(elements);
    });

    elements.checkIn.addEventListener("change", () => {
        clearBookingMessage(elements);

        elements.checkIn.setCustomValidity("");

        updateCheckoutMinimum(elements, today);

        const checkInDate = parseBookingDate(
            elements.checkIn.value
        );

        const checkOutDate = parseBookingDate(
            elements.checkOut.value
        );

        if (
            checkInDate &&
            checkOutDate &&
            checkOutDate <= checkInDate
        ) {
            elements.checkOut.value = "";
        }

        elements.checkOut.setCustomValidity("");

        updateBookingSummary(elements);
    });

    elements.checkOut.addEventListener("change", () => {
        clearBookingMessage(elements);

        elements.checkOut.setCustomValidity("");

        updateBookingSummary(elements);
    });

    elements.guests.addEventListener("change", () => {
        clearBookingMessage(elements);

        elements.guests.setCustomValidity("");

        updateBookingSummary(elements);
    });

    elements.form.addEventListener("submit", event => {
        event.preventDefault();

        clearBookingMessage(elements);

        if (!validateBookingForm(elements, today)) {
            return;
        }

        completeDemoBooking(elements);
    });

    updateCheckoutMinimum(elements, today);
}


/* =========================================================
   06. INITIAL DATE PARAMETERS
========================================================= */

function setupInitialBookingDates(elements, params) {
    const today = parseBookingDate(getLocalDateString());

    const requestedCheckIn = params.get("checkin");
    const requestedCheckOut = params.get("checkout");

    const checkInDate = parseBookingDate(requestedCheckIn);
    const checkOutDate = parseBookingDate(requestedCheckOut);

    if (checkInDate && checkInDate >= today) {
        elements.checkIn.value = requestedCheckIn;
    }

    if (
        checkInDate &&
        checkOutDate &&
        checkInDate >= today &&
        checkOutDate > checkInDate
    ) {
        elements.checkOut.value = requestedCheckOut;
    }
}


/* =========================================================
   07. GUEST OPTIONS
========================================================= */

function updateGuestOptions(elements) {
    const room = bookingRooms[elements.roomSelect.value];

    if (!room) {
        return;
    }

    const previousGuests = Number(elements.guests.value) || 2;

    elements.guests.replaceChildren();

    for (let count = 1; count <= room.capacity; count++) {
        const option = document.createElement("option");

        option.value = String(count);

        option.textContent =
            `${count} Guest${count === 1 ? "" : "s"}`;

        elements.guests.appendChild(option);
    }

    const selectedGuests = Math.min(
        previousGuests,
        room.capacity
    );

    elements.guests.value = String(selectedGuests);

    if (elements.capacityNote) {
        elements.capacityNote.textContent =
            `This accommodation can host up to ${room.capacity} guests.`;
    }
}


/* =========================================================
   08. CHECKOUT DATE MINIMUM
========================================================= */

function updateCheckoutMinimum(elements, today) {
    const checkInDate = parseBookingDate(
        elements.checkIn.value
    );

    if (!checkInDate) {
        elements.checkOut.min = today;
        return;
    }

    const minimumCheckout = addBookingDays(checkInDate, 1);

    elements.checkOut.min = getLocalDateString(minimumCheckout);
}


/* =========================================================
   09. BOOKING SUMMARY
========================================================= */

function initSummaryUpdates(elements) {
    [
        elements.roomSelect,
        elements.checkIn,
        elements.checkOut,
        elements.guests
    ].forEach(element => {
        element.addEventListener("input", () => {
            updateBookingSummary(elements);
        });
    });
}


function updateBookingSummary(elements) {
    const room = bookingRooms[elements.roomSelect.value];

    if (!room) {
        return;
    }

    // Selected room
    if (elements.summaryImage) {
        elements.summaryImage.src = room.image;
        elements.summaryImage.alt = room.name;
    }

    if (elements.summaryCategory) {
        elements.summaryCategory.textContent = room.category;
    }

    if (elements.summaryRoom) {
        elements.summaryRoom.textContent = room.name;
    }

    if (elements.summarySize) {
        elements.summarySize.textContent = `${room.size} M²`;
    }


    // Check-in
    if (elements.summaryCheckIn) {
        elements.summaryCheckIn.textContent =
            formatBookingDate(elements.checkIn.value);
    }


    // Check-out
    if (elements.summaryCheckOut) {
        elements.summaryCheckOut.textContent =
            formatBookingDate(elements.checkOut.value);
    }


    // Guests
    if (elements.summaryGuests) {
        const guestCount = Number(elements.guests.value) || 1;

        elements.summaryGuests.textContent =
            `${guestCount} ${guestCount === 1 ? "Guest" : "Guests"}`;
    }


    // Length of stay
    if (elements.summaryNights) {
        const nights = calculateNights(
            elements.checkIn.value,
            elements.checkOut.value
        );

        if (nights === null) {
            elements.summaryNights.textContent = "Not selected";
        } else {
            elements.summaryNights.textContent =
                `${nights} ${nights === 1 ? "Night" : "Nights"}`;
        }
    }
}


/* =========================================================
   10. FORM VALIDATION
========================================================= */

function validateBookingForm(elements, today) {
    let firstInvalidField = null;

    const room = bookingRooms[elements.roomSelect.value];

    const checkInDate = parseBookingDate(
        elements.checkIn.value
    );

    const checkOutDate = parseBookingDate(
        elements.checkOut.value
    );

    const guests = Number(elements.guests.value);

    const todayDate = parseBookingDate(today);

    // Clear previous custom validation errors
    [
        elements.roomSelect,
        elements.checkIn,
        elements.checkOut,
        elements.guests,
        elements.firstName,
        elements.lastName,
        elements.email,
        elements.terms
    ].forEach(field => {
        field.setCustomValidity("");
    });


    // Room validation
    if (!room) {
        elements.roomSelect.setCustomValidity(
            "Please select a valid accommodation."
        );

        firstInvalidField = firstInvalidField || elements.roomSelect;
    }


    // Check-in validation
    if (!checkInDate) {
        elements.checkIn.setCustomValidity(
            "Please select a valid check-in date."
        );

        firstInvalidField = firstInvalidField || elements.checkIn;

    } else if (checkInDate < todayDate) {
        elements.checkIn.setCustomValidity(
            "Check-in date cannot be in the past."
        );

        firstInvalidField = firstInvalidField || elements.checkIn;
    }


    // Check-out validation
    if (!checkOutDate) {
        elements.checkOut.setCustomValidity(
            "Please select a valid check-out date."
        );

        firstInvalidField = firstInvalidField || elements.checkOut;

    } else if (
        checkInDate &&
        checkOutDate <= checkInDate
    ) {
        elements.checkOut.setCustomValidity(
            "Check-out must be later than check-in."
        );

        firstInvalidField = firstInvalidField || elements.checkOut;
    }


    // Guest validation
    if (
        !room ||
        !Number.isInteger(guests) ||
        guests < 1 ||
        guests > room.capacity
    ) {
        elements.guests.setCustomValidity(
            room
                ? `This room accommodates up to ${room.capacity} guests.`
                : "Please select a valid room first."
        );

        firstInvalidField = firstInvalidField || elements.guests;
    }


    // First name
    if (!elements.firstName.value.trim()) {
        elements.firstName.setCustomValidity(
            "Please enter your first name."
        );

        firstInvalidField = firstInvalidField || elements.firstName;
    }


    // Last name
    if (!elements.lastName.value.trim()) {
        elements.lastName.setCustomValidity(
            "Please enter your last name."
        );

        firstInvalidField = firstInvalidField || elements.lastName;
    }


    // Email
    if (!elements.email.value.trim()) {
        elements.email.setCustomValidity(
            "Please enter your email address."
        );

        firstInvalidField = firstInvalidField || elements.email;

    } else if (!elements.email.validity.valid) {
        elements.email.setCustomValidity(
            "Please enter a valid email address."
        );

        firstInvalidField = firstInvalidField || elements.email;
    }


    // Terms
    if (!elements.terms.checked) {
        elements.terms.setCustomValidity(
            "Please accept the reservation terms to continue."
        );

        firstInvalidField = firstInvalidField || elements.terms;
    }


    // Focus first invalid field
    if (firstInvalidField) {
        showBookingMessage(
            "Please review the highlighted information before continuing.",
            "error",
            elements
        );

        firstInvalidField.focus();

        firstInvalidField.reportValidity();

        return false;
    }

    return true;
}


/* =========================================================
   11. FORM MESSAGES
========================================================= */

function showBookingMessage(message, type, elements) {
    if (!elements.message) {
        return;
    }

    elements.message.textContent = message;

    elements.message.classList.remove(
        "error",
        "success"
    );

    if (type) {
        elements.message.classList.add(type);
    }
}


function clearBookingMessage(elements) {
    if (!elements.message) {
        return;
    }

    elements.message.textContent = "";

    elements.message.classList.remove(
        "error",
        "success"
    );
}


/* =========================================================
   12. DEMO REFERENCE GENERATOR
========================================================= */

function generateBookingReference() {
    const timestamp = Date.now().toString(36).toUpperCase();

    const randomPart = Math.random()
        .toString(36)
        .substring(2, 7)
        .toUpperCase();

    return `AUR-DEMO-${timestamp}-${randomPart}`;
}


/* =========================================================
   13. COMPLETE DEMO BOOKING
========================================================= */

function completeDemoBooking(elements) {
    const room = bookingRooms[elements.roomSelect.value];

    if (!room) {
        return;
    }

    const firstName = elements.firstName.value.trim();

    const reference = generateBookingReference();

    const nights = calculateNights(
        elements.checkIn.value,
        elements.checkOut.value
    );

    if (elements.reference) {
        elements.reference.textContent = reference;
    }

    if (elements.successMessage) {
        elements.successMessage.textContent =
            `Thank you, ${firstName}. Your demonstration reservation for ${room.name} (${nights} ${nights === 1 ? "night" : "nights"}) has been completed successfully.`;
    }

    // Update visual progress
    updateBookingProgress(elements);


    // Hide the form
    if (elements.mainSection) {
        elements.mainSection.hidden = true;
    }

    // Display success section
    if (elements.successSection) {
        elements.successSection.hidden = false;
    }


    // Hide form progress indicator
    // after completing the demonstration
    if (elements.progressSection) {
        elements.progressSection.hidden = true;
    }


    // Move the visitor to the confirmation section
    if (elements.successSection) {
        window.scrollTo({
            top: elements.successSection.offsetTop - 30,
            behavior: "smooth"
        });
    }

    // No personal information is stored or transmitted.
}


/* =========================================================
   14. UPDATE BOOKING PROGRESS
========================================================= */

function updateBookingProgress(elements) {
    if (!elements.progressSection) {
        return;
    }

    const steps = elements.progressSection.querySelectorAll(
        ".booking-progress-step"
    );

    steps.forEach(step => {
        step.classList.add("active");
    });
}