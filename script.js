// =================================
// ROAMLY - HOMEPAGE BUTTONS
// =================================

const discoverBtn = document.getElementById("discoverBtn");

if (discoverBtn) {
    discoverBtn.addEventListener("click", function () {
        document.getElementById("explore").scrollIntoView({
            behavior: "smooth"
        });
    });
}

const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {
    exploreBtn.addEventListener("click", function () {
        document.getElementById("explore").scrollIntoView({
            behavior: "smooth"
        });
    });
}


// =================================
// ROAMLY - JAPAN TRIP PLANNER
// =================================

const durationButtons = document.querySelectorAll(".duration-btn");

const itineraryResult = document.getElementById("itinerary-result");

const itineraries = {

    3: [
        "Day 1: Explore Tokyo and visit Shibuya.",
        "Day 2: Discover Kyoto's temples and traditional streets.",
        "Day 3: Visit Mount Fuji and enjoy the scenery."
    ],

    5: [
        "Day 1: Explore Tokyo.",
        "Day 2: Visit Shibuya and Tokyo Tower.",
        "Day 3: Travel to Kyoto and explore its temples.",
        "Day 4: Discover Osaka and its famous food.",
        "Day 5: Visit Mount Fuji."
    ],

    7: [
        "Day 1: Explore Tokyo.",
        "Day 2: Visit Shibuya and Tokyo Tower.",
        "Day 3: Discover Kyoto's temples.",
        "Day 4: Explore traditional Kyoto streets.",
        "Day 5: Enjoy Osaka's food and entertainment.",
        "Day 6: Visit Mount Fuji.",
        "Day 7: Enjoy shopping and sightseeing before departure."
    ]

};

durationButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const days = this.dataset.days;

        durationButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const selectedItinerary = itineraries[days];

        itineraryResult.innerHTML = `
            <h3>Your ${days}-Day Japan Adventure</h3>
            ${selectedItinerary.map(function (day) {
                return `<p>${day}</p>`;
            }).join("")}
        `;

    });

});
// =================================
// ROAMLY - WISHLIST
// =================================

const saveButtons = document.querySelectorAll(".save-btn");

// Get previously saved destinations
let wishlist = JSON.parse(localStorage.getItem("roamlyWishlist")) || [];

saveButtons.forEach(function(button) {

    const destination = button.dataset.name;

    // Check if destination is already saved
    if (wishlist.includes(destination)) {
        button.textContent = "♥️ Saved";
    }

    button.addEventListener("click", function() {

        if (wishlist.includes(destination)) {

            wishlist = wishlist.filter(function(place) {
                return place !== destination;
            });

            button.textContent = "♡ Save to Wishlist";

        } else {

            wishlist.push(destination);

            button.textContent = "♥️ Saved";
        }

        // Store wishlist in browser
        localStorage.setItem("roamlyWishlist", JSON.stringify(wishlist));
        renderWishlist();

    });

});
// Display saved destinations in Wishlist

function renderWishlist() {

    const wishlistItems = document.getElementById("wishlist-items");

    if (!wishlistItems) return;

    const savedPlaces = JSON.parse(
        localStorage.getItem("roamlyWishlist")
    ) || [];

    if (savedPlaces.length === 0) {
        wishlistItems.innerHTML = "<p>Your wishlist is empty. Start exploring!</p>";
        return;
    }

   const destinationDetails = {
    Japan: {
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600",
        link: "japan.html"
    },
    Italy: {
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=600",
        link: "italy.html"
    },
    Switzerland: {
        image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600",
        link: "switzerland.html"
    },
    UAE: {
        image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600",
        link: "uae.html"
    }
};

wishlistItems.innerHTML = savedPlaces.map(function(place) {
    const destination = destinationDetails[place];

    return `
        <div class="wishlist-item">
            <img src="${destination.image}" alt="${place}">
            <h3>${place}</h3>
            <a href="${destination.link}">Explore Destination →</a>
        </div>
    `;
}).join("");
}

// Display wishlist when the page loads
renderWishlist();
// =================================
// ROAMLY - ITALY TRIP PLANNER
// =================================

const italyButtons = document.querySelectorAll(".italy-duration-btn");

const italyResult = document.getElementById("italy-itinerary-result");

const italyItineraries = {

    3: [
        "Day 1: Explore Rome, visit the Colosseum and Trevi Fountain.",
        "Day 2: Discover Florence and its beautiful Renaissance architecture.",
        "Day 3: Experience Venice and enjoy a gondola ride."
    ],

    5: [
        "Day 1: Explore Rome and the Colosseum.",
        "Day 2: Visit Vatican City and Trevi Fountain.",
        "Day 3: Discover Florence and its art galleries.",
        "Day 4: Explore Venice and its beautiful canals.",
        "Day 5: Enjoy Italian food and explore local markets."
    ],

    7: [
        "Day 1: Explore Rome and its historic landmarks.",
        "Day 2: Visit Vatican City and famous attractions.",
        "Day 3: Travel to Florence and explore its art.",
        "Day 4: Discover Pisa and its famous Leaning Tower.",
        "Day 5: Explore Venice and enjoy a gondola ride.",
        "Day 6: Visit the colourful Amalfi Coast.",
        "Day 7: Enjoy shopping, Italian food and sightseeing."
    ]

};

italyButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const days = this.dataset.days;

        italyButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const selectedItinerary = italyItineraries[days];

        italyResult.innerHTML = `
            <h3>Your ${days}-Day Italy Adventure</h3>
            ${selectedItinerary.map(function(day) {
                return `<p>${day}</p>`;
            }).join("")}
        `;

    });

});
const swissButtons = document.querySelectorAll(".swiss-duration-btn");
const swissResult = document.getElementById("swiss-itinerary-result");

const swissItineraries = {
    3: [
        "Day 1: Explore Zurich and enjoy its beautiful old town.",
        "Day 2: Visit Lucerne and take in the stunning lake views.",
        "Day 3: Discover Interlaken and admire the Swiss Alps."
    ],
    5: [
        "Day 1: Explore Zurich and its charming old town.",
        "Day 2: Visit Lucerne and Chapel Bridge.",
        "Day 3: Discover Interlaken and its beautiful surroundings.",
        "Day 4: Explore Grindelwald and enjoy mountain views.",
        "Day 5: Visit Lauterbrunnen and its famous waterfalls."
    ],
    7: [
        "Day 1: Explore Zurich and its old town.",
        "Day 2: Discover Lucerne and its beautiful lake.",
        "Day 3: Visit Interlaken.",
        "Day 4: Explore Grindelwald and its mountain scenery.",
        "Day 5: Discover Lauterbrunnen and its waterfalls.",
        "Day 6: Visit Zermatt and admire the Matterhorn.",
        "Day 7: Enjoy a relaxing day exploring Swiss villages."
    ]
};

swissButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const days = this.dataset.days;

        swissButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const selectedItinerary = swissItineraries[days];

        swissResult.innerHTML = `
            <h3>Your ${days}-Day Switzerland Adventure</h3>
            ${selectedItinerary.map(function(day) {
                return `<p>${day}</p>`;
            }).join("")}
        `;
    });
});
const uaeButtons = document.querySelectorAll(".uae-duration-btn");
const uaeResult = document.getElementById("uae-itinerary-result");

const uaeItineraries = {
    3: [
        "Day 1: Explore Dubai, visit Burj Khalifa and Dubai Mall.",
        "Day 2: Discover Abu Dhabi and visit Sheikh Zayed Grand Mosque.",
        "Day 3: Experience an Arabian Desert Safari and enjoy the desert sunset."
    ],
    5: [
        "Day 1: Explore Dubai and admire the Burj Khalifa.",
        "Day 2: Visit Palm Jumeirah and Dubai Marina.",
        "Day 3: Discover Abu Dhabi and Sheikh Zayed Grand Mosque.",
        "Day 4: Explore Louvre Abu Dhabi and the beautiful Corniche.",
        "Day 5: Enjoy a desert safari and traditional Emirati food."
    ],
    7: [
        "Day 1: Explore Downtown Dubai and Burj Khalifa.",
        "Day 2: Discover Dubai Marina and Palm Jumeirah.",
        "Day 3: Visit Dubai's traditional souks and historic Al Fahidi district.",
        "Day 4: Explore Abu Dhabi and Sheikh Zayed Grand Mosque.",
        "Day 5: Discover Louvre Abu Dhabi and the Corniche.",
        "Day 6: Experience the Arabian Desert and its beautiful landscapes.",
        "Day 7: Enjoy shopping, local food and a relaxing day before departure."
    ]
};

uaeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const days = this.dataset.days;

        uaeButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        const selectedItinerary = uaeItineraries[days];

        uaeResult.innerHTML = `
            <h3>Your ${days}-Day UAE Adventure</h3>
            ${selectedItinerary.map(function(day) {
                return `<p>${day}</p>`;
            }).join("")}
        `;
    });
});
const destinationSearch = document.getElementById("destinationSearch");

if (destinationSearch) {
    destinationSearch.addEventListener("input", function() {
        const searchValue = this.value.toLowerCase();

        document.querySelectorAll(".destination-card").forEach(function(card) {
            const destination = card.textContent.toLowerCase();

            card.style.display = destination.includes(searchValue)
                ? ""
                : "none";
        });
    });
}