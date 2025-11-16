async function getInfoPosts() {
    const url = "https://train-check-backend.onrender.com/bgvoz"; // tvoj Python backend
    try {
        const resp = await fetch(url);
        if (!resp.ok) {
            return [];
        }
        return await resp.json();
    } catch (err) {
        return [];
    }
}

async function showPosts() {
    const posts = await getInfoPosts();
    const postsContainer = document.getElementById("posts");

    posts.forEach(post => {
        const div = document.createElement("div");
        div.className = "post";
        div.innerHTML = `
            <h3>${post.title}</h3>
            <p><strong>ID:</strong> ${post.id}</p>
            <p><strong>Datum:</strong> ${post.date}</p>
            <p>${post.text}</p>
            <p><a href="${post.link}" target="_blank">Link</a></p>
        `;
        postsContainer.appendChild(div);
    });
}

showPosts();
