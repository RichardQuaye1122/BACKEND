// ============ REQUIRED FILES ====================
// ------------- REQUIRING EXPRESS -----------
const express = require('express');
// ------------- REQUIRING PATH ---------------
const path = require('path')
// ---------------- SERVER --------------
const server = express();

// ============= MIDDLEWARE DEFINITIONS =============
server.use(express.json()); 
server.use(express.urlencoded({ extended: true })); // Parse form data
server.use(express.static(path.join(__dirname, 'public'))); // Serve static files

// Logger middleware
server.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
})


// ------ Home ----------
server.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public','index.html')) // use sendFile
})

// ------ About ----------
server.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname,'public', 'about.html')) 
})

// ------ Form page (GET) ----------
server.get('/form', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'form.html'))
})

// ----- Form submission (POST) -----------
server.post('/form', (req, res) => {
  console.log(req.body) // Logs form data in terminal
  res.send('Form received') // Simple response like your code
})

// Update (PUT) 
server.put('/update', (req, res) => {
  res.send('Form updated')
})

// Delete (DELETE) 
server.delete('/delete', (req, res) => {
  res.send('Data deleted')
})

// PORT 
const PORT = 2000;
server.listen(PORT, () => {
  console.log('Hi, running on port 2000')
})