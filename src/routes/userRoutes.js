const express = require('express');
const container = require('../di/setup');

const router = express.Router();

// Lấy UserController từ DI Container
// Mọi dependency (UserService, UserRepository) sẽ tự động được inject
const userController = container.resolve('UserController');

// Phải sử dụng .bind() để giữ context `this` cho controller khi gọi qua route
router.get('/', userController.getAll.bind(userController));
router.get('/:id', userController.getById.bind(userController));
router.post('/', userController.create.bind(userController));

module.exports = router;
