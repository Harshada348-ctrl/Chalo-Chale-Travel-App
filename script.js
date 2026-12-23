document.querySelectorAll(".password-toggle").forEach((button) => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.target);
        if (!input) {
            return;
        }

        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        button.setAttribute("aria-label", showing ? "Show password" : "Hide password");
        button.innerHTML = showing
            ? '<i class="fas fa-eye"></i>'
            : '<i class="fas fa-eye-slash"></i>';
    });
});

document.querySelectorAll("[data-filter-toolbar]").forEach((toolbar) => {
    const section = toolbar.closest("section");
    const items = Array.from(section.querySelectorAll("[data-filter-item]"));
    const searchInput = toolbar.querySelector("[data-filter-search]");
    const emptyState = section.querySelector("[data-filter-empty]");
    let activeCategory = "all";

    const filterItems = () => {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        items.forEach((item) => {
            const categories = (item.dataset.category || "").split(/\s+/);
            const matchesCategory = activeCategory === "all" || categories.includes(activeCategory);
            const matchesSearch = item.textContent.toLowerCase().includes(query);
            const isVisible = matchesCategory && matchesSearch;

            item.classList.toggle("d-none", !isVisible);
            if (isVisible) {
                visibleCount += 1;
            }
        });

        if (emptyState) {
            emptyState.classList.toggle("d-none", visibleCount > 0);
        }
    };

    toolbar.querySelectorAll("[data-filter]").forEach((button) => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.filter;
            toolbar.querySelectorAll("[data-filter]").forEach((filterButton) => {
                filterButton.classList.toggle("active", filterButton === button);
                filterButton.setAttribute("aria-pressed", String(filterButton === button));
            });
            filterItems();
        });
    });

    searchInput.addEventListener("input", filterItems);
});