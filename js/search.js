const searchInput = document.getElementById("catsearch");
const searchCount = document.getElementById("searchCount");
const bookCards = document.querySelectorAll(".book-details");

function filterCatalog() {
    if (!searchInput) return;

    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    bookCards.forEach((card) => {
        const cardText = card.textContent.toLowerCase();
        const matches = cardText.includes(query);

        card.style.display = matches ? "" : "none";
        if (matches) {
            visibleCount += 1;
        }
    });

    if (searchCount) {
        if (!query) {
            searchCount.textContent = "";
        } else if (visibleCount === 0) {
            searchCount.textContent = `No volumes found matching "${searchInput.value.trim()}".`;
        } else {
            searchCount.textContent = `Showing ${visibleCount} of ${bookCards.length} volumes.`;
        }
    }
}

if (searchInput) {
    searchInput.addEventListener("input", filterCatalog);
}