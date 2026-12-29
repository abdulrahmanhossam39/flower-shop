const express = require("express");
const next = require("next");

const port = process.env.PORT || 3000;
const app = next({ dev: process.argv.includes("--dev") });
const handle = app.getRequestHandler();

const bouquets = [
  { id: 1, icon: "🌹", name: "بوكيه الورد الأحمر", price: 350 },
  { id: 2, icon: "🌷", name: "بوكيه التوليب", price: 450 },
  { id: 3, icon: "🌻", name: "بوكيه عباد الشمس", price: 300 },
  { id: 4, icon: "💐", name: "بوكيه مشكل", price: 400 },
];

const contact = {
  address: "15 شارع التحرير، الدقي، الجيزة",
  phone: "01000000000",
};

app.prepare().then(() => {
  const server = express();

  server.get("/api/bouquets", (req, res) => res.json(bouquets));
  server.get("/api/contact", (req, res) => res.json(contact));

  // every other request is a Next.js page
  server.use((req, res) => handle(req, res));

  server.listen(port, () => console.log(`http://localhost:${port}`));
});
