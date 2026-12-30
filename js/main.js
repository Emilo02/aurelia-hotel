/* =========================================================
   AURELIA — BOUTIQUE HOTEL
   Main JavaScript
========================================================= */

"use strict";


/* =========================================================
   01. INITIALIZATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    initMobileNavigation();
    initCurrentYear();
    initAvailabilityForm();
});


/* =========================================================
   02. MOBILE NAVIGATION
========================================================= */

function initMobileNavigation() {
    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("site-navigation");

    if (!menuToggle || !navigation) {
        return;
    }

    function openMenu() {
        navigation.classList.add("active");
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    }

    function closeMenu() {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    function toggleMenu() {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }

    // Toggle menu on button click
    menuToggle.addEventListener("click", toggleMenu);

    // Close menu after selecting a navigation link
    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside navigation
    document.addEventListener("click", event => {
        const clickedInsideMenu = navigation.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            closeMenu();
        }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    // Close menu if viewport becomes desktop size
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    });
}


/* =========================================================
   03. CURRENT YEAR
========================================================= */

function initCurrentYear() {
    const yearElement = document.getElementById("current-year");

    if (!yearElement) {
        return;
    }

    yearElement.textContent = new Date().getFullYear();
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


function parseLocalDate(value) {
    if (!value) {
        return null;
    }

    const parts = value.split("-").map(Number);

    if (parts.length !== 3 || parts.some(Number.isNaN)) {
        return null;
    }

    const [year, month, day] = parts;

    const date = new Date(year, month - 1, day);

    // Reject invalid calendar dates
    if (
        date.getFullYear() !== year ||
        date.getMonth() !== month - 1 ||
        date.getDate() !== day
    ) {
        return null;
    }

    return date;
}


function addDays(date, numberOfDays) {
    const result = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
    );

    result.setDate(result.getDate() + numberOfDays);

    return result;
}


/* =========================================================
   05. AVAILABILITY FORM
========================================================= */

function initAvailabilityForm() {
    const form = document.getElementById("availability-form");

    const checkInInput = document.getElementById("check-in");
    const checkOutInput = document.getElementById("check-out");
    const guestsInput = document.getElementById("guests");

    if (
        !form ||
        !checkInInput ||
        !checkOutInput ||
        !guestsInput
    ) {
        return;
    }

    const today = getLocalDateString();

    // Prevent selecting dates in the past
    checkInInput.min = today;

    checkOutInput.min = today;


    /* -----------------------------------------------------
       CHECK-IN VALIDATION
    ----------------------------------------------------- */

    checkInInput.addEventListener("change", () => {
        checkInInput.setCustomValidity("");

        updateCheckOutMinimum();

        const checkInDate = parseLocalDate(checkInInput.value);
        const checkOutDate = parseLocalDate(checkOutInput.value);

        // Reset checkout if it is before or equal to check-in
        if (
            checkInDate &&
            checkOutDate &&
            checkOutDate <= checkInDate
        ) {
            checkOutInput.value = "";
        }

        checkOutInput.setCustomValidity("");
    });


    /* -----------------------------------------------------
       CHECK-OUT VALIDATION
    ----------------------------------------------------- */

    checkOutInput.addEventListener("change", () => {
        checkOutInput.setCustomValidity("");

        validateCheckout();
    });


    /* -----------------------------------------------------
       UPDATE CHECK-OUT MINIMUM
    ----------------------------------------------------- */

    function updateCheckOutMinimum() {
        const checkInDate = parseLocalDate(checkInInput.value);

        if (!checkInDate) {
            checkOutInput.min = today;
            return;
        }

        const minimumCheckout = addDays(checkInDate, 1);

        checkOutInput.min = getLocalDateString(minimumCheckout);
    }


    /* -----------------------------------------------------
       VALIDATE CHECK-OUT DATE
    ----------------------------------------------------- */

    function validateCheckout() {
        checkOutInput.setCustomValidity("");

        const checkInDate = parseLocalDate(checkInInput.value);
        const checkOutDate = parseLocalDate(checkOutInput.value);

        if (!checkOutInput.value || !checkInDate || !checkOutDate) {
            return true;
        }

        if (checkOutDate <= checkInDate) {
            checkOutInput.setCustomValidity(
                "Check-out must be at least one day after check-in."
            );

            return false;
        }

        return true;
    }


    /* -----------------------------------------------------
       FORM SUBMISSION
    ----------------------------------------------------- */

    form.addEventListener("submit", event => {
        checkInInput.setCustomValidity("");
        checkOutInput.setCustomValidity("");

        const checkInDate = parseLocalDate(checkInInput.value);
        const checkOutDate = parseLocalDate(checkOutInput.value);

        let isValid = true;

        // Validate check-in
        if (!checkInDate) {
            checkInInput.setCustomValidity(
                "Please select a valid check-in date."
            );

            isValid = false;
        } else {
            const todayDate = parseLocalDate(today);

            if (checkInDate < todayDate) {
                checkInInput.setCustomValidity(
                    "Check-in date cannot be in the past."
                );

                isValid = false;
            }
        }

        // Validate check-out
        if (!checkOutDate) {
            checkOutInput.setCustomValidity(
                "Please select a valid check-out date."
            );

            isValid = false;
        } else if (checkInDate && checkOutDate <= checkInDate) {
            checkOutInput.setCustomValidity(
                "Check-out must be after check-in."
            );

            isValid = false;
        }

        // Validate guest count
        const guestCount = Number(guestsInput.value);

        if (
            !Number.isInteger(guestCount) ||
            guestCount < 1 ||
            guestCount > 6
        ) {
            guestsInput.setCustomValidity(
                "Please select between 1 and 6 guests."
            );

            isValid = false;
        } else {
            guestsInput.setCustomValidity("");
        }

        if (!isValid) {
            event.preventDefault();

            form.reportValidity();

            return;
        }

        // Valid data is submitted using the form's GET action.
        // The browser navigates to rooms.html with query parameters.
    });

    // Clear custom errors when the user edits the fields
    checkInInput.addEventListener("input", () => {
        checkInInput.setCustomValidity("");
    });

    checkOutInput.addEventListener("input", () => {
        checkOutInput.setCustomValidity("");
    });

    guestsInput.addEventListener("change", () => {
        guestsInput.setCustomValidity("");
    });

    // Initial setup
    updateCheckOutMinimum();
}