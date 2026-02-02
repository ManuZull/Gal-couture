const router = require('express').Router();

const controller = require('../controllers/itemsController');

router.get('/', controller.list);
router.get('/:id', controller.get);   // ← agregá esta línea
router.post('/', controller.create);
router.put('/:id', controller.update);   // ← PUT para editar
router.delete('/:id', controller.remove);

module.exports = router;
// "Base de datos" en memoria
let items = [
  { id: 1, name: 'Vestido de gala', description: 'Elegante y cómodo', price: 299 }
];
let nextId = 2;

// GET /api/items
router.get('/', (_req, res) => res.json(items));



// POST /api/items
router.post('/', (req, res) => {
  const newItem = { id: nextId++, ...req.body };
  items.push(newItem);
  res.status(201).json(newItem);
});

module.exports = router;