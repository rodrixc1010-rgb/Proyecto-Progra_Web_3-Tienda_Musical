import { Producto } from '../modelos/productoModelo.js';
import { check, validationResult } from 'express-validator';

// Obtener todos los productos
export const obtProductos = async (req, res) => {
  try {
    const productos = await Producto.findAll();
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Obtener un producto por ID
export const obtProductoPorID = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Insertar nuevo producto
export const insertaProducto = async (req, res) => {
  try {
    await check('nombre').notEmpty().withMessage('El nombre no puede ir vacío').run(req);
    await check('precio')
      .isNumeric().withMessage('Valor no válido')
      .custom(resultado => resultado > 0).withMessage('Precio no válido')
      .run(req);

    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      return res.status(400).send({ mensaje: errores.array() });
    }

    const productoNuevo = await Producto.create(req.body);
    res.status(201).json(productoNuevo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Actualizar producto
export const actualizaProducto = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    await check('nombre').notEmpty().withMessage('El nombre no puede ir vacío').run(req);
    await check('precio')
      .isNumeric().withMessage('Valor no válido')
      .custom(resultado => resultado > 0).withMessage('Precio no válido')
      .run(req);

    const errores = validationResult(req);
    if (!errores.isEmpty()) {
      return res.status(400).send({ mensaje: errores.array() });
    }

    const id = req.params.id;
    await Producto.update(req.body, { where: { id } });
    const productoActualizado = await Producto.findByPk(id);
    res.status(200).json(productoActualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Eliminar / Inactivar producto
export const eliminaProducto = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    const id = req.params.id;
    await Producto.destroy({ where: { id } });
    res.status(200).json({ mensaje: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};