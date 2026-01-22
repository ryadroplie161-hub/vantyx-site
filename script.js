function afficherSalons() {
    const salons = document.getElementById("salons");
    salons.classList.toggle("hidden");
}

function ouvrirGroupe() {
    alert(
        "🏆 VANTYX STUDIO – GROUPE ROBLOX\n\n" +
        "Vantyx Studio est un groupe Roblox dédié à la création de jeux ambitieux.\n\n" +
        "Nous réunissons des développeurs passionnés pour créer des expériences uniques.\n\n" +
        "Rejoins l’aventure Vantyx."
    );
}

function ouvrirJeux() {
    alert(
        "🎮 JEUX ROBLOX – EN DÉVELOPPEMENT\n\n" +
        "Premier jeu : SIGIL REALMS\n\n" +
        "Un RPG fantasy avec pouvoirs, îles, quêtes et progression complète.\n\n" +
        "📅 Jeu bientôt disponible."
    );
}

function ouvrirMaj() {
    alert(
        "🛠 MISES À JOUR\n\n" +
        "• Avancement du développement\n" +
        "• Nouvelles fonctionnalités\n" +
        "• Corrections de bugs\n\n" +
        "Les mises à jour arrivent bientôt."
    );
}

function ouvrirEvenements() {
    alert(
        "📅 ÉVÉNEMENTS\n\n" +
        "📢 23 mars : publication du jeu\n\n" +
        "• Annonces importantes\n" +
        "• Événements Discord\n" +
        "• Tests communautaires"
    );
}

function ouvrirDiscord() {
    window.open("https://discord.gg/hxC4wRd4", "_blank");
}
