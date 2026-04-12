document.querySelector("#closeModal").addEventListener("click", ()=> { document.querySelector("#authorModal").close(); });
let authorsLinks = document.querySelectorAll(".authorNames");
for (let i of authorsLinks) {
    i.addEventListener("click", displayAuthorInfo);
}

async function displayAuthorInfo() {
    //event.preventDefault();
    let authorId = this.getAttribute("authorId");
    //alert("displaying author info..." + authorId);
    let url = "/api/author/" + authorId;
    let response = await fetch(url);
    let data = await response.json();
    //console.log(data[0].firstName)
    document.querySelector("#authorName").textContent = data[0].firstName + " " + data[0].lastName;
    document.querySelector("#authorPic").src = data[0].portrait;
    document.querySelector("#authorBio").textContent = data[0].biography;

    //enable author modal
    document.querySelector("#authorModal").showModal();
}