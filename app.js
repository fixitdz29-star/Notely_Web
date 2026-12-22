// Shared Notely preferences and translations for every page.
(function () {
    const dictionaries = {
        en: {
            start: "START", tagline: "Write. Save. Organize.",
            home: "Home", trash: "Trash", settings: "Settings",
            greeting: "YOUR PERSONAL SPACE", myNotes: "My Notes",
            subtitle: "Keep your thoughts organized.", search: "Search your notes...",
            recent: "Recent Notes", notes: "Notes", noNotes: "No notes yet. Start writing your ideas!",
            noMatches: "No matching notes found.", addNote: "Add new note",
            newNote: "New Note", createIdea: "Create your first idea.",
            noteTitle: "Note title", noteContent: "Write something...", saveNote: "Save Note",
            enterBoth: "Please enter a title and note content.",
            moveToTrash: "Move to trash", settingsTitle: "Settings",
            appearance: "Appearance", darkMode: "Dark Mode",
            themeDescription: "Change app appearance", language: "Language",
            appLanguage: "App Language", languageDescription: "Choose your language",
            other: "Other", deletedNotes: "Deleted notes", about: "About Notely",
            appInfo: "Application information", privacy: "Privacy",
            privacyDescription: "Your notes stay on your device", version: "Notely · Version 1.0.0",
            recentlyDeleted: "Recently Deleted",
            trashIntro: "Deleted notes stay here until you remove them permanently.",
            empty: "Empty", trashEmpty: "Your trash is empty.",
            restore: "↩ Restore", deletePermanently: "Delete permanently",
            confirmDelete: "Delete this note permanently?",
            confirmEmpty: "Empty the trash permanently?",
            noteCount: "{count} Notes", noteCountOne: "{count} Note"
        },
        ar: {
            start: "ابدأ", tagline: "اكتب. احفظ. نظّم.",
            home: "الرئيسية", trash: "سلة المحذوفات", settings: "الإعدادات",
            greeting: "مساحتك الشخصية", myNotes: "ملاحظاتي",
            subtitle: "نظّم أفكارك وملاحظاتك.", search: "ابحث في ملاحظاتك...",
            recent: "أحدث الملاحظات", notes: "ملاحظة", noNotes: "لا توجد ملاحظات بعد. ابدأ بكتابة أفكارك!",
            noMatches: "لم يتم العثور على ملاحظات مطابقة.", addNote: "إضافة ملاحظة",
            newNote: "ملاحظة جديدة", createIdea: "أنشئ فكرتك الأولى.",
            noteTitle: "عنوان الملاحظة", noteContent: "اكتب شيئاً...", saveNote: "حفظ الملاحظة",
            enterBoth: "يرجى إدخال العنوان ومحتوى الملاحظة.",
            moveToTrash: "نقل إلى سلة المحذوفات", settingsTitle: "الإعدادات",
            appearance: "المظهر", darkMode: "الوضع الليلي",
            themeDescription: "تغيير مظهر التطبيق", language: "اللغة",
            appLanguage: "لغة التطبيق", languageDescription: "اختر لغتك",
            other: "أخرى", deletedNotes: "الملاحظات المحذوفة", about: "حول Notely",
            appInfo: "معلومات التطبيق", privacy: "الخصوصية",
            privacyDescription: "ملاحظاتك تبقى على جهازك", version: "Notely · الإصدار 1.0.0",
            recentlyDeleted: "المحذوفة مؤخراً",
            trashIntro: "تبقى الملاحظات هنا حتى تحذفها نهائياً أو تسترجعها.",
            empty: "إفراغ", trashEmpty: "سلة المحذوفات فارغة.",
            restore: "↩ استرجاع", deletePermanently: "حذف نهائي",
            confirmDelete: "هل تريد حذف هذه الملاحظة نهائياً؟",
            confirmEmpty: "هل تريد إفراغ سلة المحذوفات نهائياً؟",
            noteCount: "{count} ملاحظات", noteCountOne: "{count} ملاحظة"
        },
        fr: {
            start: "COMMENCER", tagline: "Écrire. Enregistrer. Organiser.",
            home: "Accueil", trash: "Corbeille", settings: "Paramètres",
            greeting: "VOTRE ESPACE PERSONNEL", myNotes: "Mes notes",
            subtitle: "Gardez vos pensées organisées.", search: "Rechercher dans vos notes...",
            recent: "Notes récentes", notes: "Notes", noNotes: "Aucune note. Commencez à écrire vos idées !",
            noMatches: "Aucune note correspondante trouvée.", addNote: "Ajouter une note",
            newNote: "Nouvelle note", createIdea: "Créez votre première idée.",
            noteTitle: "Titre de la note", noteContent: "Écrivez quelque chose...", saveNote: "Enregistrer",
            enterBoth: "Veuillez saisir un titre et le contenu de la note.",
            moveToTrash: "Déplacer vers la corbeille", settingsTitle: "Paramètres",
            appearance: "Apparence", darkMode: "Mode sombre",
            themeDescription: "Changer l'apparence", language: "Langue",
            appLanguage: "Langue de l'application", languageDescription: "Choisissez votre langue",
            other: "Autres", deletedNotes: "Notes supprimées", about: "À propos de Notely",
            appInfo: "Informations sur l'application", privacy: "Confidentialité",
            privacyDescription: "Vos notes restent sur votre appareil", version: "Notely · Version 1.0.0",
            recentlyDeleted: "Récemment supprimées",
            trashIntro: "Les notes restent ici jusqu'à leur restauration ou suppression définitive.",
            empty: "Vider", trashEmpty: "Votre corbeille est vide.",
            restore: "↩ Restaurer", deletePermanently: "Supprimer définitivement",
            confirmDelete: "Supprimer définitivement cette note ?",
            confirmEmpty: "Vider définitivement la corbeille ?",
            noteCount: "{count} notes", noteCountOne: "{count} note"
        }
    };

    function getLanguage() {
        const saved = localStorage.getItem("notely_language") || "en";
        return dictionaries[saved] ? saved : "en";
    }

    function t(key, values) {
        let value = dictionaries[getLanguage()][key] ?? dictionaries.en[key] ?? key;
        if (values) {
            Object.keys(values).forEach(name => {
                value = value.replaceAll("{" + name + "}", values[name]);
            });
        }
        return value;
    }

    function applyPreferences() {
        const language = getLanguage();
        const theme = localStorage.getItem("notely_theme") || "light";
        document.documentElement.lang = language;
        document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
        document.body.classList.toggle("dark", theme === "dark");

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.getAttribute("data-i18n");
            element.textContent = t(key);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            element.placeholder = t(element.getAttribute("data-i18n-placeholder"));
        });
        document.querySelectorAll("[data-i18n-aria]").forEach(element => {
            element.setAttribute("aria-label", t(element.getAttribute("data-i18n-aria")));
        });
    }

    window.Notely = {
        t,
        getLanguage,
        applyPreferences,
        setTheme(theme) {
            localStorage.setItem("notely_theme", theme);
            applyPreferences();
        },
        setLanguage(language) {
            if (!dictionaries[language]) return;
            localStorage.setItem("notely_language", language);
            applyPreferences();
        }
    };

    document.addEventListener("DOMContentLoaded", applyPreferences);
})();