// Cookie Corner - script.js
document.addEventListener("DOMContentLoaded", function () {
    // On the homepage, group the existing recipe links into a responsive grid.
    const recipeLinks = Array.from(document.querySelectorAll('a[href$=".html"]'))
        .filter(link => link.getAttribute("href") !== "index.html");

    if (recipeLinks.length > 0) {
        const wrapper = document.createElement("div");
        wrapper.className = "home-recipes";

        recipeLinks.forEach(function (link) {
            wrapper.appendChild(link);
        });

        const heading = document.querySelector("h2");
        if (heading) {
            heading.insertAdjacentElement("afterend", wrapper);
        }
    }

    // On recipe pages, turn the existing ingredient list into a checklist.
    const ingredientHeading = Array.from(document.querySelectorAll("h2"))
        .find(heading => heading.textContent.trim().toLowerCase() === "ingredients");

    if (ingredientHeading) {
        const ingredientList = ingredientHeading.nextElementSibling;

        if (ingredientList && ingredientList.tagName === "UL") {
            const items = Array.from(ingredientList.querySelectorAll("li"));
            const tools = document.createElement("div");
            tools.className = "recipe-tools";

            const progress = document.createElement("p");
            progress.textContent = "Ingredients prepared: 0 of " + items.length;

            const resetButton = document.createElement("button");
            resetButton.type = "button";
            resetButton.textContent = "Reset checklist";
            resetButton.style.cssText =
                "margin-top:10px;padding:8px 14px;border:0;border-radius:20px;" +
                "background:#8a5b3d;color:#fffaf4;cursor:pointer;font:inherit;";

            tools.appendChild(progress);
            tools.appendChild(resetButton);
            ingredientList.insertAdjacentElement("beforebegin", tools);

            function updateProgress() {
                const checkedCount = ingredientList.querySelectorAll("input:checked").length;
                progress.textContent =
                    "Ingredients prepared: " + checkedCount + " of " + items.length;
            }

            items.forEach(function (item) {
                const originalText = item.textContent.trim();
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";

                const label = document.createElement("label");
                const text = document.createElement("span");
                text.textContent = originalText;

                label.appendChild(checkbox);
                label.appendChild(text);
                item.textContent = "";
                item.classList.add("ingredient-item");
                item.appendChild(label);

                checkbox.addEventListener("change", function () {
                    item.classList.toggle("is-checked", checkbox.checked);
                    updateProgress();
                });
            });

            resetButton.addEventListener("click", function () {
                ingredientList.querySelectorAll("input").forEach(function (checkbox) {
                    checkbox.checked = false;
                    checkbox.closest("li").classList.remove("is-checked");
                });
                updateProgress();
            });
        }
    }
});
