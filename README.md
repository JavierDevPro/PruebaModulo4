## Importación automática de datos desde el CSV

El endpoint `/importAll` importa todos los datos del archivo `ExpertSoftdata.csv` en el backend, llenando todas las tablas en el orden correcto para que las relaciones funcionen y los datos de transacciones se muestren completos en el frontend.

**¿Cómo funciona?**

1. Primero se importan los tipos de transacción (`transaction_type`).
2. Luego las plataformas fintech (`fintechs`).
3. Después las direcciones (`addresses`).
4. Luego los clientes (`clients`).
5. Después los checks (`checks`).
6. Por último, las transacciones (`transactions`), que dependen de todas las anteriores.

Esto asegura que todas las claves foráneas estén resueltas y los datos no queden nulos.

**¿Cómo usarlo?**

1. Inicia el servidor con `node server.js`.
2. Haz una petición POST a `http://localhost:3000/importAll` (puedes usar Postman, Insomnia o una extensión REST Client en tu navegador).
3. Espera la confirmación de éxito.
4. Ahora sí, abre el frontend y verás la tabla de transacciones con todos los datos completos y relacionados.

Si tienes problemas con el frontend, asegúrate de recargar la página después de importar y que el backend no muestre errores.

# ExpertSoft CRUD & CSV Import

## Paso a paso para ejecutar el proyecto / Step-by-step to run the project

### Español
1. **Clona o descarga este repositorio en tu máquina.**
2. **Instala las dependencias:**
   ```bash
   npm install
   ```
3. **Configura tu base de datos MySQL:**
   - Crea una base de datos nueva en tu servidor MySQL.
   - Ejecuta el script `td_Javier_Narvaez_Hopper.sql` para crear las tablas necesarias.
   - Ajusta la configuración de conexión en `src/db.js` con tus credenciales de MySQL si es necesario.
4. **Inicia el servidor backend:**
   ```bash
   node server.js
   ```
5. **Abre tu navegador y entra a:**
   http://localhost:3000
6. **Importa todos los datos del CSV automáticamente:**
   - Haz una petición POST a `http://localhost:3000/importAll` (puedes usar Postman, Insomnia o tu navegador con una extensión como REST Client).

   - Esto importará todas las tablas en el orden correcto usando el archivo `ExpertSoftdata.csv` que ya está en el backend.
   
   - Si la importación es exitosa, verás la tabla de transacciones actualizada y un mensaje de confirmación.

### English
1. **Clone or download this repository to your machine.**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up your MySQL database:**
   - Create a new database in your MySQL server.
   - Run the script `td_Javier_Narvaez_Hopper.sql` to create the required tables.
   - Edit the connection settings in `src/db.js` with your MySQL credentials if needed.
4. **Start the backend server:**
   ```bash
   node server.js
   ```
5. **Open your browser and go to:**
   http://localhost:3000
6. **Import all CSV data automatically:**
   - Make a POST request to `http://localhost:3000/importAll` (you can use Postman, Insomnia or a browser extension like REST Client).
   - This will import all tables in the correct order using the `ExpertSoftdata.csv` file already present in the backend.
   - If the import is successful, you will see the transactions table updated and a confirmation message.

---

## Endpoints principales / Main endpoints

- `/transactions_full` — Devuelve todas las transacciones con la información relacionada (para la tabla del frontend).  
  `/transactions_full` — Returns all transactions with related info (for the frontend table).
- `/uploadTransactions` — Recibe el archivo CSV y lo importa a la base de datos.  
  `/uploadTransactions` — Receives the CSV file and imports it into the database.

## Notas adicionales / Additional notes

- Hay endpoints CRUD para cada tabla (ver `server.js`).  
  There are CRUD endpoints for each table (see `server.js`).
- El frontend usa Bootstrap para una apariencia simple y limpia.  
  The frontend uses Bootstrap for a simple, clean look.
- No hay decoración extra ni UI compleja, solo una tabla y botones para importar.  
  No extra decoration or complex UI, just a table and import buttons.
