const crypto = require("crypto");
const requestBodyparser = require("../util/body-parser");
const writeToFile = require("../util/write-to-file");
let movies = require("../data/movies.json");

module.exports = async (req, res) => {
  if (req.url === "/api/movies" && req.method === "POST") {
    try {
      let body = await requestBodyparser(req);

      // Ajout d'un ID unique
      body.id = crypto.randomUUID();

      // Pousser dans le tableau movies
      movies.push(body);

      // Sauvegarder dans le fichier
      writeToFile(movies);

      console.log("New movie added:", body); // Affiche dans le terminal

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify(body)); // Renvoie le film créé
    } catch (err) {
      console.error(err);
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          title: "Validation Failed",
          message: err.message,
        })
      );
    }
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({ title: "Not Found", message: "Route not found" })
    );
  }
};
 