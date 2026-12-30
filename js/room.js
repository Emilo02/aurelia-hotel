/* =========================================================
   AURELIA — BOUTIQUE HOTEL
   Room Details JavaScript
========================================================= */

(() => {
    "use strict";


    /* =====================================================
       01. ROOM DATABASE
    ===================================================== */

    const rooms = {

        "deluxe-room": {
            id: "deluxe-room",
            number: "01",
            name: "Deluxe Room",
            category: "COMFORT & ELEGANCE",
            subtitle: "An intimate retreat designed for effortless relaxation.",
            headingStart: "A place to",
            headingEnd: "slow down.",

            description: [
                "A beautifully balanced space created for quiet mornings, peaceful afternoons and restful evenings. Natural materials, carefully considered details and a calming atmosphere make this room the perfect place to unwind.",

                "Designed for couples and travellers seeking understated comfort, the Deluxe Room offers a welcoming setting where simplicity and thoughtful hospitality come together."
            ],

            size: 32,
            capacity: 2,
            bed: "KING BED",
            type: "DELUXE ROOM",
            view: "GARDEN VIEW",

            images: [
                "images/room-deluxe.webp",
                "images/about-hotel.webp",
                "images/experience-pool.webp"
            ],

            imageAlts: [
                "AURELIA Deluxe Room with natural textures and elegant interiors",
                "Elegant Mediterranean hotel interior",
                "Peaceful outdoor hotel pool"
            ],

            highlights: [
                {
                    title: "Thoughtful Design",
                    description: "A refined interior inspired by natural Mediterranean surroundings."
                },
                {
                    title: "Restful Comfort",
                    description: "Carefully selected details designed around your wellbeing."
                },
                {
                    title: "Personal Hospitality",
                    description: "A welcoming atmosphere and thoughtful service throughout your stay."
                }
            ],

            amenities: [
                {
                    name: "King Size Bed",
                    description: "Premium bedding and carefully selected linens."
                },
                {
                    name: "Private Bathroom",
                    description: "Contemporary finishes and refined amenities."
                },
                {
                    name: "Climate Control",
                    description: "Individually adjustable room temperature."
                },
                {
                    name: "Complimentary Wi-Fi",
                    description: "Stay connected whenever you need to."
                },
                {
                    name: "Daily Housekeeping",
                    description: "Considered service and attention to detail."
                },
                {
                    name: "In-Room Comforts",
                    description: "Thoughtful touches to make you feel at home."
                }
            ]
        },


        "sea-view-suite": {
            id: "sea-view-suite",
            number: "02",
            name: "Sea View Suite",
            category: "SPACE & SERENITY",
            subtitle: "Open views and generous proportions for a more elevated stay.",
            headingStart: "Space to",
            headingEnd: "breathe.",

            description: [
                "Created for guests who appreciate a little more room, the Sea View Suite combines generous proportions with a refined Mediterranean atmosphere.",

                "Natural textures, carefully selected furnishings and expansive views create an inviting environment for slow mornings, relaxed afternoons and memorable evenings."
            ],

            size: 48,
            capacity: 3,
            bed: "KING BED",
            type: "SEA VIEW SUITE",
            view: "SEA VIEW",

            images: [
                "images/room-suite.webp",
                "images/hero-hotel.webp",
                "images/dining.webp"
            ],

            imageAlts: [
                "AURELIA Sea View Suite with elegant Mediterranean interiors",
                "Mediterranean boutique hotel exterior",
                "Elegant Mediterranean dining experience"
            ],

            highlights: [
                {
                    title: "Generous Space",
                    description: "A beautifully proportioned suite with room to relax and unwind."
                },
                {
                    title: "Mediterranean Views",
                    description: "An elevated perspective inspired by the surrounding landscape."
                },
                {
                    title: "Elevated Comfort",
                    description: "Thoughtful furnishings and premium details throughout the suite."
                }
            ],

            amenities: [
                {
                    name: "King Size Bed",
                    description: "Premium bedding and carefully selected linens."
                },
                {
                    name: "Sea View",
                    description: "A beautiful outlook inspired by the Mediterranean."
                },
                {
                    name: "Separate Lounge",
                    description: "Additional space to relax during your stay."
                },
                {
                    name: "Private Bathroom",
                    description: "Refined finishes and contemporary amenities."
                },
                {
                    name: "Complimentary Wi-Fi",
                    description: "Stay connected whenever you need to."
                },
                {
                    name: "In-Room Comforts",
                    description: "Carefully selected details for a more personal stay."
                }
            ]
        },


        "private-villa": {
            id: "private-villa",
            number: "03",
            name: "Private Villa",
            category: "PRIVACY & INDULGENCE",
            subtitle: "A secluded Mediterranean retreat with space to truly unwind.",
            headingStart: "Your own",
            headingEnd: "private escape.",

            description: [
                "The Private Villa offers an atmosphere of privacy, freedom and understated luxury. Generous living spaces and a secluded outdoor terrace create a setting designed for guests who value their own space.",

                "From quiet mornings on the terrace to relaxed evenings in thoughtfully designed interiors, the villa offers a more independent way to experience AURELIA."
            ],

            size: 76,
            capacity: 4,
            bed: "KING BED + SOFA BED",
            type: "PRIVATE VILLA",
            view: "PRIVATE TERRACE",

            images: [
                "images/room-villa.webp",
                "images/about-hotel.webp",
                "images/experience-pool.webp"
            ],

            imageAlts: [
                "AURELIA Private Villa with spacious natural interiors",
                "Mediterranean hotel architecture and natural materials",
                "Private outdoor pool surrounded by greenery"
            ],

            highlights: [
                {
                    title: "Complete Privacy",
                    description: "A secluded setting designed for a more personal experience."
                },
                {
                    title: "Generous Living",
                    description: "Spacious interiors offering room to relax and reconnect."
                },
                {
                    title: "Private Terrace",
                    description: "Your own outdoor space for slow mornings and quiet evenings."
                }
            ],

            amenities: [
                {
                    name: "King Size Bed",
                    description: "Premium bedding and carefully selected linens."
                },
                {
                    name: "Sofa Bed",
                    description: "Additional sleeping space for extra guests."
                },
                {
                    name: "Private Terrace",
                    description: "Your own outdoor area to enjoy the surroundings."
                },
                {
                    name: "Private Bathroom",
                    description: "Contemporary finishes and refined amenities."
                },
                {
                    name: "Living Area",
                    description: "Generous space for relaxing and spending time together."
                },
                {
                    name: "Complimentary Wi-Fi",
                    description: "Stay connected whenever you need to."
                }
            ]
        }

    };


    /* =====================================================
       02. INITIALIZATION
    ===================================================== */

    document.addEventListener("DOMContentLoaded", initRoomPage);


    function initRoomPage() {
        const params = new URLSearchParams(window.location.search);
        const roomId = params.get("id") || "deluxe-room";

        const room = rooms[roomId];

        if (!room) {
            showInvalidRoom();
            return;
        }

        const elements = getPageElements();

        document.title = `${room.name} — AURELIA Boutique Hotel`;

        updateMetaDescription(
            `Discover the ${room.name} at AURELIA Boutique Hotel. Explore room details, amenities and reservation options.`
        );

        renderRoomDetails(room, elements);
        renderRoomGallery(room, elements);
        renderRoomHighlights(room, elements);
        renderRoomAmenities(room, elements);

        initRoomGallery(room, elements);
        initRoomBooking(room, elements, params);

        hideCurrentRoom(room);
        preserveNavigationParameters(params);

        updateRoomBreadcrumb(room, elements);
    }


    /* =====================================================
       03. PAGE ELEMENTS
    ===================================================== */

    function getPageElements() {
        return {
            breadcrumbName: document.getElementById("room-breadcrumb-name"),

            category: document.getElementById("room-category"),
            title: document.getElementById("room-title"),
            subtitle: document.getElementById("room-subtitle"),
            number: document.getElementById("room-number"),

            descriptionHeading: document.getElementById(
                "room-description-heading"
            ),

            description: document.getElementById("room-description"),

            size: document.getElementById("room-size"),
            capacity: document.getElementById("room-capacity"),
            bed: document.getElementById("room-bed"),
            type: document.getElementById("room-type"),
            view: document.getElementById("room-view"),

            mainImage: document.getElementById("room-main-image"),
            galleryCounter: document.getElementById(
                "room-gallery-counter"
            ),
            thumbnails: document.getElementById(
                "room-gallery-thumbnails"
            ),

            highlights: document.querySelectorAll(".room-highlight"),
            amenities: document.getElementById("room-amenities-grid"),

            bookingForm: document.getElementById("room-booking-form"),
            hiddenRoomId: document.getElementById("room-booking-id"),
            checkIn: document.getElementById("room-checkin"),
            checkOut: document.getElementById("room-checkout"),
            guests: document.getElementById("room-guests"),
            bookingMessage: document.getElementById(
                "room-booking-message"
            )
        };
    }


    /* =====================================================
       04. ROOM DETAILS
    ===================================================== */

    function renderRoomDetails(room, elements) {
        if (elements.category) {
            elements.category.textContent = room.category;
        }

        if (elements.title) {
            elements.title.textContent = room.name;
        }

        if (elements.subtitle) {
            elements.subtitle.textContent = room.subtitle;
        }

        if (elements.number) {
            elements.number.textContent = room.number;
        }

        if (elements.size) {
            elements.size.textContent = `${room.size} M²`;
        }

        if (elements.capacity) {
            elements.capacity.textContent =
                `${room.capacity} GUEST${room.capacity === 1 ? "" : "S"}`;
        }

        if (elements.bed) {
            elements.bed.textContent = room.bed;
        }

        if (elements.type) {
            elements.type.textContent = room.type;
        }

        if (elements.view) {
            elements.view.textContent = room.view;
        }

        if (elements.descriptionHeading) {
            const heading = document.createDocumentFragment();

            heading.appendChild(
                document.createTextNode(`${room.headingStart} `)
            );

            const emphasis = document.createElement("em");
            emphasis.textContent = room.headingEnd;

            heading.appendChild(emphasis);

            elements.descriptionHeading.replaceChildren(heading);
        }

        if (elements.description) {
            elements.description.replaceChildren();

            room.description.forEach(text => {
                const paragraph = document.createElement("p");
                paragraph.textContent = text;

                elements.description.appendChild(paragraph);
            });
        }
    }


    /* =====================================================
       05. META DESCRIPTION
    ===================================================== */

    function updateMetaDescription(description) {
        let meta = document.querySelector(
            'meta[name="description"]'
        );

        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "description";
            document.head.appendChild(meta);
        }

        meta.content = description;
    }


    /* =====================================================
       06. BREADCRUMB
    ===================================================== */

    function updateRoomBreadcrumb(room, elements) {
        if (elements.breadcrumbName) {
            elements.breadcrumbName.textContent =
                room.name.toUpperCase();
        }
    }


    /* =====================================================
       07. ROOM GALLERY
    ===================================================== */

    function renderRoomGallery(room, elements) {
        if (!elements.mainImage || !elements.thumbnails) {
            return;
        }

        elements.mainImage.src = room.images[0];
        elements.mainImage.alt = room.imageAlts[0];

        const thumbnailButtons = Array.from(
            elements.thumbnails.querySelectorAll(".room-thumbnail")
        );

        thumbnailButtons.forEach((button, index) => {
            const image = button.querySelector("img");

            if (!image) {
                return;
            }

            image.src = room.images[index];
            image.alt = room.imageAlts[index];

            button.dataset.galleryIndex = String(index);

            const isActive = index === 0;

            button.classList.toggle("active", isActive);
            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });

        updateGalleryCounter(0, room.images.length, elements);
    }


    function initRoomGallery(room, elements) {
        if (!elements.thumbnails || !elements.mainImage) {
            return;
        }

        const buttons = Array.from(
            elements.thumbnails.querySelectorAll(".room-thumbnail")
        );

        buttons.forEach(button => {
            button.addEventListener("click", () => {
                const index = Number(button.dataset.galleryIndex);

                if (
                    !Number.isInteger(index) ||
                    index < 0 ||
                    index >= room.images.length
                ) {
                    return;
                }

                showGalleryImage(index);
            });
        });


        function showGalleryImage(index) {
            const buttons = Array.from(
                elements.thumbnails.querySelectorAll(".room-thumbnail")
            );

            elements.mainImage.classList.add("changing");

            const nextImage = room.images[index];

            const preloadedImage = new Image();

            preloadedImage.onload = () => {
                elements.mainImage.src = nextImage;
                elements.mainImage.alt = room.imageAlts[index];

                elements.mainImage.classList.remove("changing");
            };

            preloadedImage.onerror = () => {
                elements.mainImage.classList.remove("changing");
                console.error(
                    `AURELIA: Could not load gallery image: ${nextImage}`
                );
            };

            preloadedImage.src = nextImage;

            buttons.forEach((button, buttonIndex) => {
                const isActive = buttonIndex === index;

                button.classList.toggle("active", isActive);
                button.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );
            });

            updateGalleryCounter(
                index,
                room.images.length,
                elements
            );
        }
    }


    function updateGalleryCounter(index, total, elements) {
        if (!elements.galleryCounter) {
            return;
        }

        const current = String(index + 1).padStart(2, "0");
        const count = String(total).padStart(2, "0");

        elements.galleryCounter.textContent =
            `${current} / ${count}`;
    }


    /* =====================================================
       08. ROOM HIGHLIGHTS
    ===================================================== */

    function renderRoomHighlights(room, elements) {
        if (!elements.highlights.length) {
            return;
        }

        elements.highlights.forEach((element, index) => {
            const highlight = room.highlights[index];

            if (!highlight) {
                element.hidden = true;
                return;
            }

            element.hidden = false;

            const title = element.querySelector("h3");
            const description = element.querySelector("p");

            if (title) {
                title.textContent = highlight.title;
            }

            if (description) {
                description.textContent = highlight.description;
            }
        });
    }


    /* =====================================================
       09. ROOM AMENITIES
    ===================================================== */

    function renderRoomAmenities(room, elements) {
        if (!elements.amenities) {
            return;
        }

        elements.amenities.replaceChildren();

        room.amenities.forEach((amenity, index) => {
            const article = document.createElement("div");
            article.className = "room-amenity";

            const icon = document.createElement("span");
            icon.className = "amenity-icon";
            icon.textContent = String(index + 1).padStart(2, "0");
            icon.setAttribute("aria-hidden", "true");

            const heading = document.createElement("h3");
            heading.textContent = amenity.name;

            const description = document.createElement("p");
            description.textContent = amenity.description;

            article.append(icon, heading, description);

            elements.amenities.appendChild(article);
        });
    }


    /* =====================================================
       10. DATE HELPERS
    ===================================================== */

    function getLocalDateString(date = new Date()) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    function parseDate(value) {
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


    function addDays(date, days) {
        const result = new Date(
            date.getFullYear(),
            date.getMonth(),
            date.getDate()
        );

        result.setDate(result.getDate() + days);

        return result;
    }


    /* =====================================================
       11. BOOKING FORM
    ===================================================== */

    function initRoomBooking(room, elements, params) {
        const form = elements.bookingForm;

        if (
            !form ||
            !elements.checkIn ||
            !elements.checkOut ||
            !elements.guests
        ) {
            return;
        }

        const today = getLocalDateString();

        if (elements.hiddenRoomId) {
            elements.hiddenRoomId.value = room.id;
        }

        elements.checkIn.min = today;
        elements.checkOut.min = today;

        setupGuestOptions(room, elements, params);
        setupInitialDates(elements, params);

        elements.checkIn.addEventListener("change", () => {
            clearBookingMessage(elements);

            elements.checkIn.setCustomValidity("");

            updateCheckoutMinimum(elements, today);

            const checkInDate = parseDate(elements.checkIn.value);
            const checkOutDate = parseDate(elements.checkOut.value);

            if (
                checkInDate &&
                checkOutDate &&
                checkOutDate <= checkInDate
            ) {
                elements.checkOut.value = "";
            }

            elements.checkOut.setCustomValidity("");
        });


        elements.checkOut.addEventListener("change", () => {
            clearBookingMessage(elements);
            elements.checkOut.setCustomValidity("");
        });


        elements.guests.addEventListener("change", () => {
            clearBookingMessage(elements);
            elements.guests.setCustomValidity("");
        });


        form.addEventListener("submit", event => {
            if (!validateBooking(room, elements, today)) {
                event.preventDefault();
                form.reportValidity();
                return;
            }

            clearBookingMessage(elements);
        });

        updateCheckoutMinimum(elements, today);
    }


    /* =====================================================
       12. GUEST OPTIONS
    ===================================================== */

    function setupGuestOptions(room, elements, params) {
        const requestedGuests = Number(params.get("guests"));

        let selectedGuests = 2;

        if (
            Number.isInteger(requestedGuests) &&
            requestedGuests >= 1
        ) {
            selectedGuests = Math.min(requestedGuests, room.capacity);
        }

        elements.guests.replaceChildren();

        for (let count = 1; count <= room.capacity; count++) {
            const option = document.createElement("option");

            option.value = String(count);
            option.textContent =
                `${count} Guest${count === 1 ? "" : "s"}`;

            elements.guests.appendChild(option);
        }

        elements.guests.value = String(selectedGuests);

        if (
            Number.isInteger(requestedGuests) &&
            requestedGuests > room.capacity
        ) {
            showBookingMessage(
                `This room accommodates up to ${room.capacity} guests. The guest count has been adjusted.`,
                "error",
                elements
            );
        }
    }


    /* =====================================================
       13. INITIAL DATES
    ===================================================== */

    function setupInitialDates(elements, params) {
        const today = parseDate(getLocalDateString());

        const requestedCheckIn = parseDate(params.get("checkin"));
        const requestedCheckOut = parseDate(params.get("checkout"));

        const validCheckIn =
            requestedCheckIn && requestedCheckIn >= today;

        if (validCheckIn) {
            elements.checkIn.value = params.get("checkin");
        }

        const validCheckOut =
            validCheckIn &&
            requestedCheckOut &&
            requestedCheckOut > requestedCheckIn;

        if (validCheckOut) {
            elements.checkOut.value = params.get("checkout");
        }

        if (params.get("checkin") && !validCheckIn) {
            showBookingMessage(
                "The selected check-in date is no longer valid. Please choose another date.",
                "error",
                elements
            );
        } else if (
            params.get("checkout") &&
            !validCheckOut
        ) {
            showBookingMessage(
                "Please select a valid check-out date.",
                "error",
                elements
            );
        }
    }


    /* =====================================================
       14. CHECKOUT MINIMUM
    ===================================================== */

    function updateCheckoutMinimum(elements, today) {
        const checkInDate = parseDate(elements.checkIn.value);

        if (!checkInDate) {
            elements.checkOut.min = today;
            return;
        }

        const minimumCheckout = addDays(checkInDate, 1);

        elements.checkOut.min = getLocalDateString(minimumCheckout);
    }


    /* =====================================================
       15. BOOKING VALIDATION
    ===================================================== */

    function validateBooking(room, elements, today) {
        let valid = true;

        const checkInValue = elements.checkIn.value;
        const checkOutValue = elements.checkOut.value;

        const checkInDate = parseDate(checkInValue);
        const checkOutDate = parseDate(checkOutValue);

        const guests = Number(elements.guests.value);

        elements.checkIn.setCustomValidity("");
        elements.checkOut.setCustomValidity("");
        elements.guests.setCustomValidity("");

        clearBookingMessage(elements);


        // Check-in validation
        if (!checkInDate) {
            elements.checkIn.setCustomValidity(
                "Please select a valid check-in date."
            );

            valid = false;

        } else if (checkInDate < parseDate(today)) {
            elements.checkIn.setCustomValidity(
                "Check-in cannot be in the past."
            );

            valid = false;
        }


        // Check-out validation
        if (!checkOutDate) {
            elements.checkOut.setCustomValidity(
                "Please select a valid check-out date."
            );

            valid = false;

        } else if (
            checkInDate &&
            checkOutDate <= checkInDate
        ) {
            elements.checkOut.setCustomValidity(
                "Check-out must be after check-in."
            );

            valid = false;
        }


        // Guest validation
        if (
            !Number.isInteger(guests) ||
            guests < 1 ||
            guests > room.capacity
        ) {
            elements.guests.setCustomValidity(
                `This room accommodates between 1 and ${room.capacity} guests.`
            );

            valid = false;
        }


        if (!valid) {
            showBookingMessage(
                "Please check your dates and guest selection.",
                "error",
                elements
            );

            return false;
        }

        showBookingMessage(
            "Your selection is ready. Continue to complete the booking details.",
            "success",
            elements
        );

        return true;
    }


    /* =====================================================
       16. BOOKING MESSAGES
    ===================================================== */

    function showBookingMessage(message, type, elements) {
        if (!elements.bookingMessage) {
            return;
        }

        elements.bookingMessage.textContent = message;
        elements.bookingMessage.classList.remove("error", "success");

        if (type) {
            elements.bookingMessage.classList.add(type);
        }
    }


    function clearBookingMessage(elements) {
        if (!elements.bookingMessage) {
            return;
        }

        elements.bookingMessage.textContent = "";
        elements.bookingMessage.classList.remove("error", "success");
    }


    /* =====================================================
       17. HIDE CURRENT ROOM FROM OTHER ROOMS
    ===================================================== */

    function hideCurrentRoom(room) {
        const cards = document.querySelectorAll(".other-room-card");

        cards.forEach(card => {
            const link = card.querySelector("a[href*='room.html']");

            if (!link) {
                return;
            }

            try {
                const url = new URL(
                    link.href,
                    window.location.href
                );

                const linkedRoomId = url.searchParams.get("id");

                card.hidden = linkedRoomId === room.id;

            } catch (error) {
                console.error(
                    "AURELIA: Could not identify related room.",
                    error
                );
            }
        });
    }


    /* =====================================================
       18. PRESERVE SEARCH PARAMETERS
    ===================================================== */

    function preserveNavigationParameters(params) {
        const checkIn = params.get("checkin");
        const checkOut = params.get("checkout");
        const guests = params.get("guests");

        const links = document.querySelectorAll(
            'a[href*="room.html"], a[href*="booking.html"]'
        );

        links.forEach(link => {
            try {
                const url = new URL(
                    link.getAttribute("href"),
                    window.location.href
                );

                const fileName = url.pathname.split("/").pop();

                if (
                    fileName !== "room.html" &&
                    fileName !== "booking.html"
                ) {
                    return;
                }

                if (checkIn) {
                    url.searchParams.set("checkin", checkIn);
                }

                if (checkOut) {
                    url.searchParams.set("checkout", checkOut);
                }

                if (guests) {
                    url.searchParams.set("guests", guests);
                }

                link.href = url.toString();

            } catch (error) {
                console.error(
                    "AURELIA: Could not preserve booking parameters.",
                    error
                );
            }
        });
    }


    /* =====================================================
       19. INVALID ROOM
    ===================================================== */

    function showInvalidRoom() {
        const main = document.getElementById("main-content");

        if (!main) {
            return;
        }

        document.title = "Room Not Found — AURELIA Boutique Hotel";

        const section = document.createElement("section");
        section.className = "rooms-empty-state";
        section.style.display = "flex";

        const eyebrow = document.createElement("p");
        eyebrow.className = "section-eyebrow";
        eyebrow.textContent = "ACCOMMODATION";

        const heading = document.createElement("h1");
        heading.textContent = "Room not found.";

        heading.style.color = "var(--color-olive)";
        heading.style.fontFamily = "var(--font-heading)";
        heading.style.fontSize = "clamp(42px, 6vw, 65px)";

        const description = document.createElement("p");
        description.textContent =
            "The accommodation you are looking for could not be found. Explore our collection instead.";

        const link = document.createElement("a");
        link.href = "rooms.html";
        link.className = "button button-primary";
        link.textContent = "EXPLORE ALL ROOMS";

        section.append(
            eyebrow,
            heading,
            description,
            link
        );

        main.replaceChildren(section);
    }

})();