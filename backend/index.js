const express = require('express');
const cors = require('cors');
const items = require('./services/items');
const login = require('./login');
const itemsRoutes = require('./routes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api', itemsRoutes);

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const result = await login.getUserData(username, password);
    
    if (result.data && result.data.nombre) {
      res.json({ 
        success: true, 
        user: {
          nombre: result.data.nombre,
          rol: result.data.rol,
          username: username
        }
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Usuario o contraseña incorrectos' 
      });
    }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

app.get('/deleteItem', async function(req, res, next) {
  try {
    const result = await items.deleteData(req, res);
    res.json(result);
  } catch (err) {
    console.error(`Error while deleting items `, err.message);
    next(err);
  }
});

app.listen(3001, () => {
  console.log('Backend running on port 3001');
});