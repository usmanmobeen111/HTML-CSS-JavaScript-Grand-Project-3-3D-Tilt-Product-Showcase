const editor = document.getElementById("editor");
const preview = document.getElementById("preview");
const themeToggle = document.getElementById("themeToggle");

// Load saved note
editor.value = localStorage.getItem("markdownNote") || "# Welcome!\nStart typing...";

// Render Markdown
function renderMarkdown() {
  preview.innerHTML = marked.parse(editor.value);
  localStorage.setItem("markdownNote", editor.value);
}

renderMarkdown();

// Live update
editor.addEventListener("input", renderMarkdown);

// Theme toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
