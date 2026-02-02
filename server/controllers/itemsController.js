// base en memoria (más adelante la podés cambiar por Mongo/MySQL)
let items = [];

const list   = (_req, res) => res.json(items);
const get = (req, res) => {
  const item = items.find(i => i.id === req.params.id);
  return item
    ? res.json(item)
    : res.status(404).json({ msg: 'No encontrado' });
};
const create = (req, res) => {
  const nuevo = { id: Date.now().toString(), ...req.body };
  items.push(nuevo);
  return res.status(201).json(nuevo);
};
const update = (req, res) => {
  const idx = items.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ msg: 'No encontrado' });
  items[idx] = { ...items[idx], ...req.body };
  return res.json(items[idx]);
};
const remove = (req, res) => {
  const idx = items.findIndex(i => i.id === req.params.id);
  if (idx === -1) return res.status(404).json({ msg: 'No encontrado' });
  const [deleted] = items.splice(idx, 1);
  return res.json(deleted);
};

module.exports = { list, get, create, update, remove };