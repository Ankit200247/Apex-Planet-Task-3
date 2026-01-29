const postsData = [
    { title: "First Post", content: "This is the first post content." },
    { title: "Learning JavaScript", content: "JavaScript makes websites interactive." },
    { title: "PHP Pagination", content: "Pagination helps manage large datasets." },
    { title: "Search Feature", content: "Search by title or content easily." },
    { title: "Web Development", content: "HTML CSS JS PHP MySQL." },
    { title: "Frontend Design", content: "Good UI improves UX." },
    { title: "Backend Logic", content: "PHP handles server-side logic." },
    { title: "Bootstrap", content: "Bootstrap helps with responsive design." }
];

const postsPerPage = 3;
let currentPage = 1;
let filteredPosts = postsData;

const postsContainer = document.getElementById("posts");
const paginationContainer = document.getElementById("pagination");
const searchInput = document.getElementById("searchInput");

// Display Posts
function displayPosts() {
    postsContainer.innerHTML = "";

    const start = (currentPage - 1) * postsPerPage;
    const end = start + postsPerPage;
    const paginatedPosts = filteredPosts.slice(start, end);

    paginatedPosts.forEach(post => {
        const postDiv = document.createElement("div");
        postDiv.classList.add("post");
        postDiv.innerHTML = `
            <h2>${post.title}</h2>
            <p>${post.content}</p>
        `;
        postsContainer.appendChild(postDiv);
    });

    displayPagination();
}

// Display Pagination
function displayPagination() {
    paginationContainer.innerHTML = "";
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement("button");
        btn.textContent = i;
        btn.classList.add("page-btn");

        if (i === currentPage) {
            btn.classList.add("active");
        }

        btn.addEventListener("click", () => {
            currentPage = i;
            displayPosts();
        });

        paginationContainer.appendChild(btn);
    }
}

// Search
searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.toLowerCase();
    filteredPosts = postsData.filter(post =>
        post.title.toLowerCase().includes(searchValue) ||
        post.content.toLowerCase().includes(searchValue)
    );
    currentPage = 1;
    displayPosts();
});

// Initial Load
displayPosts();