const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post("/enviar-pedido", async (req, res) => {
  const { cliente, productos } = req.body;

  const mensaje = `
Pedido de: ${cliente}\n
Productos:\n
${productos.map(p => `${p.nombre} - $${p.precio}`).join("\n")}
\nTotal: $${productos.reduce((sum,p)=>sum+p.precio,0)}
`;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "lacolmena903@gmail.com",
      pass: "axtq stcx fods fsyu"
    }
  });

  try {
    await transporter.sendMail({
      from: "lacolmena903@gmail.com",
      to: "lacolmena903@gmail.com",
      subject: `Nuevo pedido de ${cliente}`,
      text: mensaje
    });
    res.json({ ok: true });
  } catch (error) {
    console.error(error);
    res.json({ ok: false });
  }
});

app.listen(5000, () => console.log("Backend corriendo en puerto 5000"));
