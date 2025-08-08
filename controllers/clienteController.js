const clientes = [];

export const obtenerClientes = (req, res) => {
  res.json(clientes);
};

export const crearCliente = (req, res) => {
  const nuevoCliente = { ...req.body, trabajos: [] };
  clientes.push(nuevoCliente);
  res.status(201).json(nuevoCliente);
};

export const obtenerClientePorId = (req, res) => {
  const cliente = clientes[req.params.id];
  cliente ? res.json(cliente) : res.status(404).json({ mensaje: "No encontrado" });
};

export const actualizarCliente = (req, res) => {
  const cliente = clientes[req.params.id];
  if (cliente) {
    clientes[req.params.id] = { ...cliente, ...req.body };
    res.json(clientes[req.params.id]);
  } else {
    res.status(404).json({ mensaje: "No encontrado" });
  }
};

export const eliminarCliente = (req, res) => {
  if (clientes[req.params.id]) {
    clientes.splice(req.params.id, 1);
    res.json({ mensaje: "Cliente eliminado" });
  } else {
    res.status(404).json({ mensaje: "No encontrado" });
  }
};

export const obtenerTrabajosCliente = (req, res) => {
  const cliente = clientes[req.params.id];
  cliente ? res.json(cliente.trabajos || []) : res.status(404).json({ mensaje: "No encontrado" });
};

export const agregarTrabajoCliente = (req, res) => {
  const cliente = clientes[req.params.id];
  if (cliente) {
    cliente.trabajos.push(req.body);
    res.status(201).json(cliente.trabajos);
  } else {
    res.status(404).json({ mensaje: "No encontrado" });
  }
};

export const eliminarTrabajoCliente = (req, res) => {
  const cliente = clientes[req.params.id];
  if (cliente && cliente.trabajos && cliente.trabajos[req.params.index]) {
    cliente.trabajos.splice(req.params.index, 1);
    res.json({ mensaje: "Trabajo eliminado" });
  } else {
    res.status(404).json({ mensaje: "Trabajo no encontrado" });
  }
};