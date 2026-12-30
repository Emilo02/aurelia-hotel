/* =========================================================
   AURELIA — BOUTIQUE HOTEL
   Rooms & Suites JavaScript
========================================================= */

(() => {
    "use strict";


    /* =====================================================
       01. INITIALIZATION
    ===================================================== */

    document.addEventListener("DOMContentLoaded", initRoomsPage);


    function initRoomsPage() {
        const elements = {
            grid: document.getElementById("rooms-listing-grid"),
            categoryFilter: document.getElementById("room-type-filter"),
            sortSelect: document.getElementById("room-sort"),
            resultsCount: document.getElementById("rooms-results-count"),
            emptyState: document.getElementById("rooms-empty-state"),
            resetButton: document.getElementById("reset-room-filters"),

            checkIn: document.getElementById("rooms-checkin"),
            checkOut: document.getElementById("rooms-checkout"),
            guests: document.getElementById("rooms-guests"),
            searchMessage: document.getElementById("rooms-search-message")
        };

        if (
            !elements.grid ||
            !elements.categoryFilter ||
            !elements.sortSelect
        ) {
            return;
        }

        const roomCards = Array.from(
            elements.grid.querySelectorAll(".listing-room-card")
        );

        if (roomCards.length === 0) {
            return;
        }

        const originalOrder = new Map(
            roomCards.map((card, index) => [card, index])
        );

        const searchState = readSearchParameters();

        initSearchSummary(elements, searchState);
        initRoomFilters(elements, roomCards, originalOrder, searchState);
        updateForwardLinks(searchState);
    }


    /* =====================================================
       02. READ URL PARAMETERS
    ===================================================== */

    function readSearchParameters() {
        const params = new URLSearchParams(window.location.search);

        const checkInValue = params.get("checkin");
        const checkOutValue = params.get("checkout");
        const guestsValue = params.get("guests");

        const checkInDate = parseDate(checkInValue);
        const checkOutDate = parseDate(checkOutValue);

        let validDates = false;

        if (checkInDate && checkOutDate) {
            validDates = checkOutDate > checkInDate;
        }

        const guestsNumber = Number(guestsValue);

        const validGuests =
            guestsValue !== null &&
            Number.isInteger(guestsNumber) &&
            guestsNumber >= 1 &&
            guestsNumber <= 6;

        return {
            checkin: validDates ? checkInValue : null,
            checkout: validDates ? checkOutValue : null,
            guests: validGuests ? guestsNumber : null,
            hasSearch: validDates || validGuests
        };
    }


    /* =====================================================
       03. DATE HELPERS
    ===================================================== */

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


    function formatDate(value) {
        const date = parseDate(value);

        if (!date) {
            return "—";
        }

        return new Intl.DateTimeFormat("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }).format(date);
    }


    /* =====================================================
       04. SEARCH SUMMARY
    ===================================================== */

    function initSearchSummary(elements, searchState) {
        if (elements.checkIn) {
            elements.checkIn.textContent = searchState.checkin
                ? formatDate(searchState.checkin)
                : "—";
        }

        if (elements.checkOut) {
            elements.checkOut.textContent = searchState.checkout
                ? formatDate(searchState.checkout)
                : "—";
        }

        updateGuestSummary(elements, searchState);

        updateSearchMessage(elements, searchState);
    }


    function updateGuestSummary(elements, searchState) {
        if (!elements.guests) {
            return;
        }

        if (!searchState.guests) {
            elements.guests.textContent = "—";
            return;
        }

        const guestLabel = searchState.guests === 1
            ? "Guest"
            : "Guests";

        elements.guests.textContent =
            `${searchState.guests} ${guestLabel}`;
    }


    function updateSearchMessage(elements, searchState) {
        if (!elements.searchMessage) {
            return;
        }

        const hasDates = Boolean(
            searchState.checkin && searchState.checkout
        );

        const hasGuests = Boolean(searchState.guests);

        if (hasDates && hasGuests) {
            elements.searchMessage.textContent =
                "Your selected dates and guest preferences are ready. Live room availability is not connected in this demo.";
            return;
        }

        if (hasDates) {
            elements.searchMessage.textContent =
                "Your selected stay dates are ready. Choose the accommodation that suits you best.";
            return;
        }

        if (hasGuests) {
            elements.searchMessage.textContent =
                `Explore accommodation options suitable for ${searchState.guests} ${searchState.guests === 1 ? "guest" : "guests"}.`;
            return;
        }

        elements.searchMessage.textContent =
            "Explore our accommodation and find your perfect space.";
    }


    /* =====================================================
       05. ROOM FILTERS & SORTING
    ===================================================== */

    function initRoomFilters(
        elements,
        roomCards,
        originalOrder,
        searchState
    ) {
        elements.categoryFilter.addEventListener("change", () => {
            applyRoomFilters(
                elements,
                roomCards,
                originalOrder,
                searchState
            );
        });

        elements.sortSelect.addEventListener("change", () => {
            applyRoomFilters(
                elements,
                roomCards,
                originalOrder,
                searchState
            );
        });

        if (elements.resetButton) {
            elements.resetButton.addEventListener("click", () => {
                elements.categoryFilter.value = "all";
                elements.sortSelect.value = "featured";

                // Remove the guest restriction when viewing all rooms.
                searchState.guests = null;

                updateGuestSummary(elements, searchState);
                updateSearchMessage(elements, searchState);
                updateForwardLinks(searchState);
                updateURL(searchState);

                applyRoomFilters(
                    elements,
                    roomCards,
                    originalOrder,
                    searchState
                );
            });
        }

        applyRoomFilters(
            elements,
            roomCards,
            originalOrder,
            searchState
        );
    }


    function applyRoomFilters(
        elements,
        roomCards,
        originalOrder,
        searchState
    ) {
        const selectedCategory = elements.categoryFilter.value;
        const selectedSort = elements.sortSelect.value;

        let visibleCount = 0;

        const sortedCards = [...roomCards];

        // Sorting
        sortedCards.sort((a, b) => {
            const sizeA = Number(a.dataset.size);
            const sizeB = Number(b.dataset.size);

            if (selectedSort === "size-asc") {
                return sizeA - sizeB;
            }

            if (selectedSort === "size-desc") {
                return sizeB - sizeA;
            }

            return originalOrder.get(a) - originalOrder.get(b);
        });

        // Reorder cards in the DOM
        sortedCards.forEach(card => {
            elements.grid.appendChild(card);
        });

        // Filtering
        sortedCards.forEach(card => {
            const category = card.dataset.category;
            const capacity = Number(card.dataset.capacity);

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory;

            const matchesGuests =
                !searchState.guests ||
                capacity >= searchState.guests;

            const isVisible =
                matchesCategory && matchesGuests;

            card.hidden = !isVisible;

            if (isVisible) {
                visibleCount++;
            }
        });

        updateResultsCount(elements.resultsCount, visibleCount);

        updateEmptyState(elements, visibleCount);
    }


    /* =====================================================
       06. RESULTS COUNT
    ===================================================== */

    function updateResultsCount(element, count) {
        if (!element) {
            return;
        }

        const label = count === 1 ? "SPACE" : "SPACES";

        element.textContent =
            `${String(count).padStart(2, "0")} ${label}`;
    }


    /* =====================================================
       07. EMPTY STATE
    ===================================================== */

    function updateEmptyState(elements, visibleCount) {
        const hasResults = visibleCount > 0;

        if (elements.emptyState) {
            elements.emptyState.hidden = hasResults;
        }

        elements.grid.hidden = !hasResults;
    }


    /* =====================================================
       08. UPDATE URL
    ===================================================== */

    function updateURL(searchState) {
        const url = new URL(window.location.href);

        if (searchState.checkin) {
            url.searchParams.set("checkin", searchState.checkin);
        } else {
            url.searchParams.delete("checkin");
        }

        if (searchState.checkout) {
            url.searchParams.set("checkout", searchState.checkout);
        } else {
            url.searchParams.delete("checkout");
        }

        if (searchState.guests) {
            url.searchParams.set("guests", String(searchState.guests));
        } else {
            url.searchParams.delete("guests");
        }

        window.history.replaceState({}, "", url.toString());
    }


    /* =====================================================
       09. PRESERVE SEARCH PARAMETERS
    ===================================================== */

    function updateForwardLinks(searchState) {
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

                // Preserve existing room ID and other parameters.
                if (searchState.checkin) {
                    url.searchParams.set(
                        "checkin",
                        searchState.checkin
                    );
                } else {
                    url.searchParams.delete("checkin");
                }

                if (searchState.checkout) {
                    url.searchParams.set(
                        "checkout",
                        searchState.checkout
                    );
                } else {
                    url.searchParams.delete("checkout");
                }

                if (searchState.guests) {
                    url.searchParams.set(
                        "guests",
                        String(searchState.guests)
                    );
                } else {
                    url.searchParams.delete("guests");
                }

                link.href = url.toString();

            } catch (error) {
                console.error(
                    "AURELIA: Could not update navigation link.",
                    error
                );
            }
        });
    }

})();