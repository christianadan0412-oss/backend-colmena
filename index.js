const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

const app = express();

// Permite que cualquier frontend haga solicitudes
app.use(cors({ origin: "*" }));
app.use(bodyParser.json());

// Ruta para enviar pedidos
app.post("/enviar-pedido", async (req, res) => {
  const { cliente, productos } = req.body;

  if (!cliente || !productos || productos.length === 0) {
    return res.status(400).json({ ok: false, error: "Faltan datos del pedido" });
  }

  const mensaje = `
Pedido de: ${cliente}\n
Productos:\n
${productos.map(p => `${p.nombre} - $${p.precio}`).join("\n")}
\nTotal: $${productos.reduce((sum, p) => sum + p.precio, 0)}
`;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "lacolmena903@gmail.com",
      pass: process.env.EMAIL_PASSWORD, // usar variable de entorno en Render
    },
  });

  try {
    await transporter.sendMail({
      from: "lacolmena903@gmail.com",
      to: "lacolmena903@gmail.com",
      subject: `Nuevo pedido de ${cliente}`,
      text: mensaje,
    });
    res.json({ ok: true });
  } catch (error) {
    console.error("Error al enviar correo:", error);
    res.status(500).json({ ok: false, error: "Error al enviar correo" });
  }
});

// Puerto dinámico para Render
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend corriendo en puerto ${PORT}`));
