const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

// Función reutilizable para renderizar vistas
function renderView(res, viewName, data) {
    const filePath = path.join(__dirname, "views", `${viewName}.hbs`);
    fs.readFile(filePath, "utf8", (err, templateData) => {
        if (err) {
            res.statusCode = 500;
            res.end("Error interno del servidor");
            return;
        }
        const template = handlebars.compile(templateData);
        const html = template(data);
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(html);
    });
}

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        renderView(res, "home", {
            title: "Servidor con Handlebars 🚀",
            welcomeMessage: "Bienvenido al laboratorio de Node.js",
            day: new Date().toLocaleDateString("es-PE"),
            students: ["Miguel", "Abel", "Paulo", "Carlos"],
        });

    } else if (req.url === "/about") {
        renderView(res, "about", {
            title: "Acerca del Curso",
            course: "Desarrollo de Aplicaciones Web Avanzado",
            teacher: "Miguel",
            date: new Date().toLocaleDateString("es-PE"),
            section: "5-C24 Sección A-B",
        });

    } else if (req.url === "/students") {
        // Se calcula aprobado: true si nota > 15
        const students = [
            { name: "Miguel", grade: 18 },
            { name: "Abel", grade: 14 },
            { name: "Paulo", grade: 16 },
            { name: "Carlos", grade: 12 },
            { name: "Lucía", grade: 19 },
            { name: "Diana", grade: 15 },
        ].map(s => ({ ...s, aprobado: s.grade > 15 }));

        renderView(res, "students", {
            title: "Estudiantes",
            students,
        });

    } else {
        res.statusCode = 404;
        res.end("<h1>404 - Página no encontrada</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});