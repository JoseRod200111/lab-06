import http from "http"
import fs from "fs/promises"
import path from "path"

const PORT = 3000

const server = http.createServer(async (req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" })
    res.end("Servidor activo")
    return
  }

 if (req.url === "/info") {
  const info = {
    mensaje: "Ruta de información del laboratorio",
    curso: "Sistemas y Tecnologías Web",
    tecnologia: "Node.js"
  }

  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" })
  res.end(JSON.stringify(info))
  return
}
if (req.url === "/saludo") {
  res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" })
  res.end("Hola, bienvenido al servidor del laboratorio")
  return
}

if (req.url === "/api/student") {
  const filePath = path.join(process.cwd(), "datos.json")
  const texto = await fs.readFile(filePath, "utf-8")
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" })
  res.end(texto)
  return
}
if (req.url === "/api/status") {
  const statusInfo = {
    ok: true,
    status: "Servidor funcionando correctamente",
    puerto: PORT
  }

  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" })
  res.end(JSON.stringify(statusInfo))
  return
}

res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
res.end(`404 - Ruta no encontrada: ${req.url}`)
})

server.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:3000")
})