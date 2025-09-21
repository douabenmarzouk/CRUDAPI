const fs = require("fs");
const path = require("path");

// Chemin vers movies.json
const filePath = path.join(__dirname, "../data/movies.json");

// Fonction pour écrire dans le fichier JSON
const writeToFile = (movies) => {
    fs.writeFileSync(filePath, JSON.stringify(movies, null, 2));
};

module.exports = (req, res) => {
    // Extraire ID de l'URL
    const parts = req.url.split("/");
    const id = Number(parts[3]);

    if (!id) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "ID is required" }));
    }

    // Lire le fichier JSON à jour
    const movies = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    const index = movies.findIndex(movie => movie.id === id);

    if (index === -1) {

        
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Movie not found" }));
    }

    const deleted = movies.splice(index, 1);

    // Écrire les modifications
    writeToFile(movies);

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Movie deleted", movie: deleted[0] }));
};
