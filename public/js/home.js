document.querySelector("#searchByKeywordForm").addEventListener("submit", validateKeywordForm);

// ensures keyword has at least 3 characters
function validateKeywordForm() {
    let keyword = document.querySelector("input[name=keyword]").value;
    let errorMsg = document.querySelector("#keywordError");

    if (keyword.length < 3) {
        event.preventDefault(); // stop form submission
        errorMsg.textContent = "Keyword must be at least 3 characters.";
        errorMsg.style.color = "red";
    } else {
        errorMsg.textContent = ""; // clear message if valid
    }
}