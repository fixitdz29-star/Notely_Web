// NOTELY - HOME PAGE
const t = (key, values) => window.Notely.t(key, values);
const safeRead = (key) => {
    try {
        const value = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
};

const notesGrid = document.getElementById("notesGrid");
const notesCount = document.getElementById("notesCount");
const emptyMessage = document.getElementById("emptyMessage");
const modal = document.getElementById("noteModal");
const addBtn = document.getElementById("addNoteBtn");
const closeBtn = document.getElementById("closeModal");
const saveBtn = document.getElementById("saveNoteBtn");
const titleInput = document.getElementById("noteTitle");
const contentInput = document.getElementById("noteContent");
const searchInput = document.getElementById("searchInput");

let notes = safeRead("notely_notes");

function saveNotes() {
    localStorage.setItem("notely_notes", JSON.stringify(notes));
}

function openModal() {
    modal.classList.add("show");
    titleInput.focus();
}
function closeModal() {
    modal.classList.remove("show");
}
addBtn.addEventListener("click", openModal);
closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
});

saveBtn.addEventListener("click", () => {
    const title = titleInput.value.trim();
    const content = contentInput.value.trim();
    if (!title || !content) {
        alert(t("enterBoth"));
        return;
    }
    notes.unshift({
        id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random(),
        title,
        content,
        date: new Date().toLocaleDateString()
    });
    saveNotes();
    titleInput.value = "";
    contentInput.value = "";
    closeModal();
    renderNotes(searchInput.value.trim());
});

function renderNotes(search = "") {
    notesGrid.innerHTML = "";
    const normalizedSearch = search.toLocaleLowerCase();
    const filteredNotes = notes.filter(note =>
        String(note.title || "").toLocaleLowerCase().includes(normalizedSearch) ||
        String(note.content || "").toLocaleLowerCase().includes(normalizedSearch)
    );

    const count = filteredNotes.length;
    notesCount.textContent = count === 1
        ? t("noteCountOne", {count})
        : t("noteCount", {count});

    emptyMessage.style.display = count === 0 ? "block" : "none";
    emptyMessage.textContent = search ? t("noMatches") : t("noNotes");

    filteredNotes.forEach(note => {
        const card = document.createElement("article");
        card.className = "note-card";

        const title = document.createElement("h4");
        title.textContent = note.title || "";

        const content = document.createElement("p");
        content.textContent = note.content || "";

        const date = document.createElement("small");
        date.textContent = note.date || "";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "🗑️";
        deleteBtn.className = "delete-note-btn";
        deleteBtn.title = t("moveToTrash");
        deleteBtn.setAttribute("aria-label", t("moveToTrash"));
        deleteBtn.addEventListener("click", () => {
            const trash = safeRead("notely_trash");
            // Avoid adding the same note twice if the click is repeated.
            if (!trash.some(item => String(item.id) === String(note.id))) {
                trash.unshift(note);
                localStorage.setItem("notely_trash", JSON.stringify(trash));
            }
            notes = notes.filter(item => String(item.id) !== String(note.id));
            saveNotes();
            renderNotes(searchInput.value.trim());
        });

        card.append(title, content, date, deleteBtn);
        notesGrid.appendChild(card);
    });
}

searchInput.addEventListener("input", () => renderNotes(searchInput.value.trim()));

document.getElementById("settingsBtn").addEventListener("click", () => {
    window.location.href = "settings.html";
});
document.getElementById("navSettings").addEventListener("click", () => {
    window.location.href = "settings.html";
});
document.getElementById("trashBtn").addEventListener("click", () => {
    window.location.href = "trash.html";
});
document.getElementById("navTrash").addEventListener("click", () => {
    window.location.href = "trash.html";
});

window.addEventListener("storage", event => {
    if (event.key === "notely_notes") {
        notes = safeRead("notely_notes");
        renderNotes(searchInput.value.trim());
    }
});
renderNotes();