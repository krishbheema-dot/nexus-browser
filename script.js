
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

function searchWeb() {
    let query = searchInput.value.trim();

    if (!query) {
        searchInput.focus();
        return;
    }

    let url;

    // Check whether the input looks like a website address
    if (
        query.includes(".") &&
        !query.includes(" ") &&
        !query.startsWith("http://") &&
        !query.startsWith("https://")
    ) {
        url = "https://" + query;
    } else if (
        query.startsWith("http://") ||
        query.startsWith("https://")
    ) {
        url = query;
    } else {
        url = "https://www.google.com/search?q=" +
            encodeURIComponent(query);
    }

    window.open(url, "_blank", "noopener,noreferrer");
}

searchButton.addEventListener("click", searchWeb);

searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchWeb();
    }
});
