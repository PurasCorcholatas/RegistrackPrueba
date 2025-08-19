import { body, param } from 'express-validator';
import { Rol } from '../models/Rol.js'; // importa tu modelo de roles

// Crear rol
export const createRoleValidation = [
  body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio')
    .custom(async (value) => {
      const existe = await Rol.findOne({ where: { nombre: value } });
      if (existe) {
        throw new Error('Ya existe un rol con ese nombre');
      }
      return true;
    })
];

// Actualizar rol
export const updateRoleValidation = [
  param('id').isInt().withMessage('ID inválido'),
  body('nombre')
    .optional()
    .notEmpty().withMessage('El nombre no puede estar vacío')
    .custom(async (value, { req }) => {
      const existe = await Rol.findOne({ where: { nombre: value } });
      if (existe && existe.id !== parseInt(req.params.id)) {
        throw new Error('Ya existe un rol con ese nombre');
      }
      return true;
    }),
  body('estado').optional().isBoolean().withMessage('El estado debe ser true o false')
];

// Cambiar estado
export const changeStateValidation = [
  param('id').isInt().withMessage('ID inválido'),
  body('estado').isBoolean().withMessage('El estado debe ser true o false')
];

// Eliminar rol
export const deleteRoleValidation = [
  param('id').isInt().withMessage('ID inválido')
];

export const roleMiddleware = (rolesPermitidos = []) => {
  return (req, res, next) => {
    if (!req.user || !rolesPermitidos.some(r => r.toLowerCase() === req.user.rol.toLowerCase())) {
      return res.status(403).json({ mensaje: "No tienes permisos" });
    }
    next();
  };
};
