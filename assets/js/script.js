document.addEventListener("DOMContentLoaded", () => {
    const searchBtn = document.getElementById("search-btn");
    const wikiInput = document.getElementById("wiki-input");

    searchBtn.addEventListener("click", () => {
        const query = wikiInput.value.trim();
        if (query) {
            fetchWikiData(query);
        }
    });

    wikiInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const query = wikiInput.value.trim();
            if (query) {
                fetchWikiData(query);
            }
        }
    });
});

async function fetchWikiData(title) {
    const resultContainer = document.getElementById("wiki-result");
    const errorContainer = document.getElementById("error-message");

    resultContainer.classList.add("hidden");
    errorContainer.classList.add("hidden");

    const formattedTitle = encodeURIComponent(title.replace(/\s+/g, '_'));
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${formattedTitle}`;

    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("Статтю не знайдено. Перевірте правильність написання англійською мовою.");
            }
            throw new Error(`Помилка запиту: ${response.status}`);
        }

        const data = await response.json();

        renderWikiCard(data);
    } catch (err) {
        errorContainer.textContent = err.message;
        errorContainer.classList.remove("hidden");
    }
}

function renderWikiCard(data) {
    const container = document.getElementById("wiki-result");
    container.innerHTML = "";

    const titleEl = document.createElement("h2");
    titleEl.textContent = data.title;

    const badgeEl = document.createElement("span");
    badgeEl.className = "badge";
    badgeEl.textContent = data.description || "Стаття Вікіпедії";

    const descEl = document.createElement("p");
    descEl.textContent = data.extract || "Опис відсутній.";

    container.appendChild(titleEl);
    container.appendChild(badgeEl);

    if (data.thumbnail && data.thumbnail.source) {
        const imgEl = document.createElement("img");
        imgEl.src = data.thumbnail.source;
        imgEl.alt = data.title;
        imgEl.className = "project-img";
        container.appendChild(imgEl);
    }

    const linkEl = document.createElement("a");
    linkEl.href = data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(data.title)}`;
    linkEl.target = "_blank";
    linkEl.className = "btn";
    linkEl.textContent = "Читати повну статтю";
    container.appendChild(linkEl);

    container.classList.remove("hidden");
}