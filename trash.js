const trashList = document.getElementById("trashList");
const trashEmpty = document.getElementById("trashEmpty");
const emptyTrashBtn = document.getElementById("emptyTrashBtn");
const t = (key) => window.Notely.t(key);

function safeRead(key) {
    try {
        const value = JSON.parse(localStorage.getItem(key) || "[]");
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}
let notes = safeRead("notely_notes");
let deletedNotes = safeRead("notely_trash");

function saveData() {
    localStorage.setItem("notely_notes", JSON.stringify(notes));
    localStorage.setItem("notely_trash", JSON.stringify(deletedNotes));
}

function renderTrash() {
    trashList.innerHTML = "";
    trashEmpty.style.display = deletedNotes.length === 0 ? "block" : "none";

    deletedNotes.forEach(note => {
        const card = document.createElement("article");
        card.className = "trash-card";

        const title = document.createElement("h3");
        title.textContent = note.title || "";
        const content = document.createElement("p");
        content.textContent = note.content || "";

        const actions = document.createElement("div");
        actions.className = "trash-actions";

        const restoreBtn = document.createElement("button");
        restoreBtn.type = "button";
        restoreBtn.className = "restore-btn";
        restoreBtn.textContent = t("restore");
        restoreBtn.addEventListener("click", () => {
            const exists = notes.some(item => String(item.id) === String(note.id));
            if (!exists) notes.unshift(note);
            deletedNotes = deletedNotes.filter(item => String(item.id) !== String(note.id));
            saveData();
            renderTrash();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = t("deletePermanently");
        deleteBtn.addEventListener("click", () => {
            if (!confirm(t("confirmDelete"))) return;
            deletedNotes = deletedNotes.filter(item => String(item.id) !== String(note.id));
            saveData();
            renderTrash();
        });

        actions.append(restoreBtn, deleteBtn);
        card.append(title, content, actions);
        trashList.appendChild(card);
    });
}

emptyTrashBtn.addEventListener("click", () => {
    if (deletedNotes.length === 0) return;
    if (!confirm(t("confirmEmpty"))) return;
    deletedNotes = [];
    saveData();
    renderTrash();
});

window.addEventListener("storage", event => {
    if (event.key === "notely_trash" || event.key === "notely_notes") {
        notes = safeRead("notely_notes");
        deletedNotes = safeRead("notely_trash");
        renderTrash();
    }
});
window.Notely.applyPreferences();
renderTrash();