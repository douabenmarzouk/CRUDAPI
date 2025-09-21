module.exports = (req, res) => {
    let baseUrl = req.url.substring(0, req.url.lastIndexOf("/") + 1);
    console.log(baseUrl);

    let id = req.url.split("/")[3];
    const regexV8 = /^[0-9]+$/; // pour ID numérique

    // Route principale /api/movies → retourne tous les films
    if (req.url === "/api/movies") {
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify(req.movies));
        return;
    }

    // ID invalide → 400 Bad Request
    if (!regexV8.test(id)) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({
            title: "Validation Failed",
            message: "ID must be a number"
        }));
        return;
    }

    // ID valide → chercher le film
    if (baseUrl === "/api/movies/" && regexV8.test(id)) {
        let filterMovie = req.movies.filter((movie) => movie.id === parseInt(id));

        if (filterMovie.length > 0) {
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify(filterMovie));
        } else {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({
                title: "Not Found",
                message: "Movie not found"
            }));
        }
        return;
    }

    // Route non trouvée → 404
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
        title: "Not Found",
        message: "Route not found"
    }));
};
