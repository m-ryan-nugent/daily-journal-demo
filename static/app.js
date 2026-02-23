document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("entry-input");
  const saveBtn = document.getElementById("save-btn");
  const entriesList = document.getElementById("entries-list");
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;

  // Theme
  const saved = localStorage.getItem("theme") || "light";
  root.setAttribute("data-theme", saved);
  themeToggle.textContent = saved === "dark" ? "Dark" : "Light";

  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme");
    const next = current === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    themeToggle.textContent = next === "dark" ? "Dark" : "Light";
  });

  // Load entries
  async function loadEntries() {
    const res = await fetch("/api/entries");
    const entries = await res.json();
    entriesList.innerHTML = "";

    if (entries.length === 0) {
      entriesList.innerHTML = '<p class="empty-msg">No entries yet.</p>';
      return;
    }

    entries.forEach((e) => {
      const div = document.createElement("div");
      div.className = "entry";
      div.innerHTML = `
        <div class="entry-header">
          <span class="entry-date">${e.created_at}</span>
          <button class="delete-btn" data-id="${e.id}">delete</button>
        </div>
        <div class="entry-content">${escapeHtml(e.content)}</div>
      `;
      entriesList.appendChild(div);
    });
  }

  // Save entry
  saveBtn.addEventListener("click", async () => {
    const content = input.value.trim();
    if (!content) return;

    await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    input.value = "";
    loadEntries();
  });

  // Delete entry
  entriesList.addEventListener("click", async (e) => {
    if (!e.target.classList.contains("delete-btn")) return;
    const id = e.target.dataset.id;
    await fetch(`/api/entries/${id}`, { method: "DELETE" });
    loadEntries();
  });

  // Ctrl+Enter to save
  input.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      saveBtn.click();
    }
  });

  function escapeHtml(text) {
    const d = document.createElement("div");
    d.textContent = text;
    return d.innerHTML;
  }

  loadEntries();
});
