module.exports = async (request) => {
    return new Promise((resolve, reject) => {
        let body = "";

        request.on("data", (chunk) => {
            body += chunk.toString();
        });

        request.on("end", () => {
            console.log("Raw body received:", body); // 🔍 debug

            if (!body.trim()) {
                 console.log("Raw body received:", body); 
                return reject(new Error("Request body is empty"));
            }

            try {
                const parsed = JSON.parse(body);

                // Vérification simple des champs
                if (!parsed.title || !parsed.year || !parsed.genre) {
                    return reject(new Error("Missing required fields: title, year, genre"));
                }

                resolve(parsed);
            } catch (err) {
                reject(new Error("Invalid JSON body"));
            }
        });

        request.on("error", (err) => {
            reject(err);
        });
    });
};
