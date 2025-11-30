const express = require('express');
const router = express.Router();
const items = require('./services/items');

router.get('/coleccion', async (req, res) => {
  try {
    const result = await items.getData(req, res);
    res.json({ success: true, data: result.data });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

router.post('/coleccion', async (req, res) => {
  try {
    const affectedRows = await items.insertData(req, res);
    res.json({ success: true, affectedRows });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

router.delete('/coleccion', async (req, res) => {
  try {
    const affectedRows = await items.deleteData(req, res);
    res.json({ success: true, affectedRows });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

module.exports = router;