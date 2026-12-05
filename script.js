// ===================================
// HELPHUB - FAQ INTERACTIVE FEATURES
// ===================================

const faqItems = document.querySelectorAll(".faq-item");
const faqQuestions = document.querySelectorAll(".faq-question");

const searchInput = document.getElementById("searchInput");
const clearSearch = document.getElementById("clearSearch");

const categoryButtons = document.querySelectorAll(".category");

const resultCount = document.getElementById("resultCount");
const noResults = document.getElementById("noResults");

const expandAllButton = document.getElementById("expandAll");
const collapseAllButton = document.getElementById("collapseAll");

let activeCategory = "all";


// 1. OPEN AND CLOSE FAQ ANSWERS

faqQuestions.forEach((question) => {
    question.addEventListener("click", () => {
        const isOpen =
            question.getAttribute("aria-expanded") === "true";

        question.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        question.closest(".faq-item").classList.toggle(
            "open",
            !isOpen
        );
    });
});


// 2. SEARCH AND CATEGORY FILTERING

function filterFAQs() {
    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    let visibleCount = 0;

    faqItems.forEach((item) => {
        const questionText = item
            .querySelector(".faq-question")
            .innerText.toLowerCase();

        const answerText = item
            .querySelector(".faq-answer")
            .innerText.toLowerCase();

        const itemCategory = item.dataset.category;

        const matchesSearch =
            questionText.includes(searchText) ||
            answerText.includes(searchText);

        const matchesCategory =
            activeCategory === "all" ||
            itemCategory === activeCategory;

        const isVisible =
            matchesSearch && matchesCategory;

        item.hidden = !isVisible;

        if (isVisible) {
            visibleCount++;
        }
    });

    // Update the question count

    resultCount.textContent =
        `${visibleCount} question${visibleCount !== 1 ? "s" : ""}`;

    // Display a message when no questions match

    noResults.hidden = visibleCount !== 0;

    // Show the clear button only when searching

    clearSearch.style.display =
        searchInput.value.length > 0 ? "flex" : "none";
}

searchInput.addEventListener("input", filterFAQs);


// 3. CLEAR SEARCH

clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    filterFAQs();
    searchInput.focus();
});


// 4. CATEGORY BUTTONS

categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;

        categoryButtons.forEach((categoryButton) => {
            const isActive = categoryButton === button;

            categoryButton.classList.toggle(
                "active",
                isActive
            );

            categoryButton.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });

        filterFAQs();
    });
});


// 5. EXPAND ALL VISIBLE QUESTIONS

expandAllButton.addEventListener("click", () => {
    faqItems.forEach((item) => {
        if (!item.hidden) {
            const question = item.querySelector(
                ".faq-question"
            );

            question.setAttribute(
                "aria-expanded",
                "true"
            );

            item.classList.add("open");
        }
    });
});


// 6. COLLAPSE ALL VISIBLE QUESTIONS

collapseAllButton.addEventListener("click", () => {
    faqItems.forEach((item) => {
        if (!item.hidden) {
            const question = item.querySelector(
                ".faq-question"
            );

            question.setAttribute(
                "aria-expanded",
                "false"
            );

            item.classList.remove("open");
        }
    });
});


// 7. INITIALIZE THE PAGE

categoryButtons.forEach((button) => {
    button.setAttribute(
        "aria-pressed",
        String(button.dataset.category === "all")
    );
});

filterFAQs();