const express = require("express");
// const { listen } = require("node:quic");
const app = express();

const port  = process.env.port || 3000;

const nomApp = process.env.NOM_APP || "Mon API Node.js sur Render";

app.get("/",(req,res) => {
    res.send(`Bienvenue sur ${nomApp}`);
})

app.get("/about",(req,res) => {
    res.send("Ceci est une petite API sur render");
});

app.get("/bonjour",(req,res) => {
    res.send("Bonjour Unes, ton API fonctionne correctement");
})

app.listen(port,"0.0.0.0",() => {
    console.log(`Serveur démarré sur le port ${port}`);
})