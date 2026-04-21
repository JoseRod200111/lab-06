# Laboratorio 6 - Node.js

## Estudiante
Jose Roberto Rodriguez Reyes

## Curso
Sistemas y Tecnologías Web

## Descripción
Este laboratorio consiste en ejecutar un servidor con errores, identificar los problemas, corregirlos, comprobar su funcionamiento desde un cliente y luego realizar nuevas modificaciones solicitadas en el documento.

## Parte 1 - Ejecución del archivo original

Se ejecutó el archivo servidor-malo.js con el comando:

node servidor-malo.js

## Resultado obtenido

SyntaxError: missing ) after argument list

## Observación inicial

El servidor no ejecuta correctamente porque el archivo tiene un error de sintaxis que debe corregirse antes de poder probar las rutas.
## Primer error encontrado

El primer error encontrado fue un problema de sintaxis al final de la creación del servidor con http.createServer(...).

Faltaba cerrar correctamente la función con ) antes de server.listen(...), por lo que Node mostraba el error:

SyntaxError: missing ) after argument list

## Primera corrección realizada

Se corrigió el cierre de http.createServer(...) y también se cerró correctamente la llamada a server.listen(...).
![alt text](image.png)
## Verificación después de la primera corrección

Después de corregir el error de sintaxis, el archivo pudo ejecutarse correctamente y mostró el mensaje:

Servidor corriendo en http://localhost:3000

Esto confirma que el servidor puede iniciar.
![alt text](image-2.png)
## Segunda prueba desde el cliente

Se probó la ruta:

http://localhost:3000/info

Resultado:
La ruta respondió con el texto:

Ruta de información

Problema encontrado:
Aunque la ruta responde, no cumple con lo solicitado, ya que debe devolver un JSON con propiedades específicas y no solo texto fijo.
![alt text](image-1.png)
## Tercera prueba desde el cliente

Se probó la ruta:

http://localhost:3000/api/student

Resultado:
La ruta respondió con:

{}

Problema encontrado:
La ruta no está devolviendo correctamente los datos esperados. Se observó que el archivo se lee sin await, por lo que no se obtiene el contenido real del archivo antes de responder.
![alt text](image-3.png)
## Cuarta prueba desde el cliente

Se probó una ruta inexistente en el navegador:

http://localhost:3000/prueba

Resultado:
La respuesta mostrada fue:

Ruta no encontrada

Problema encontrado:
Aunque sí existe una respuesta para rutas no válidas, esta todavía no cumple completamente con lo solicitado, ya que más adelante debe devolver un 404 mostrando también la ruta que el usuario intentó visitar.
![alt text](image-4.png)
## Archivo adicional creado

Se creó el archivo datos.json para que la ruta /api/student pueda leer información desde un archivo JSON local y responder correctamente.
## Corrección en la ruta /api/student

Se corrigió la lectura del archivo datos.json en la ruta /api/student.

Cambios realizados:
- se agregó await a fs.readFile(...)
- se devolvió el contenido real del archivo JSON
- se ajustó el Content-Type para responder como JSON
## Corrección en la ruta /info

La ruta /info fue modificada para cumplir con lo solicitado en el laboratorio.

Cambios realizados:
- se corrigió el tipo de contenido JSON
- se dejó de responder texto fijo
- ahora responde un objeto JSON con las propiedades mensaje, curso y tecnologia
## Nueva ruta /saludo

Se agregó la ruta /saludo para responder texto plano con un mensaje definido por el estudiante.
## Nueva ruta /api/status

Se agregó la ruta /api/status para responder un JSON con información básica del servidor.

Propiedades incluidas:
- ok
- status
- puerto
## Corrección de la respuesta 404

La respuesta para rutas no encontradas fue modificada para cumplir con el laboratorio.

Cambios realizados:
- se cambió el código de respuesta de 200 a 404
- se agregó la ruta intentada por el usuario en el mensaje de respuesta
## Pruebas finales del servidor corregido

Después de realizar las correcciones y agregar las nuevas rutas, se probó el servidor desde el navegador con las siguientes rutas:

- http://localhost:3000/
![alt text](image-5.png)
- http://localhost:3000/info
![alt text](image-6.png)
- http://localhost:3000/saludo
![alt text](image-7.png)
- http://localhost:3000/api/student
![alt text](image-8.png)
- http://localhost:3000/api/status
![alt text](image-9.png)
- http://localhost:3000/prueba
![alt text](image-10.png)
Resultado:
Todas las rutas respondieron correctamente.