const container = require('./container');

// Import classes
const UserRepository = require('../repositories/UserRepository');
const UserService = require('../services/UserService');
const UserController = require('../controllers/UserController');

// Đăng ký các dependency vào Container
// 1. UserRepository không có dependency
container.register('UserRepository', UserRepository, []);

// 2. UserService phụ thuộc vào UserRepository
container.register('UserService', UserService, ['UserRepository']);

// 3. UserController phụ thuộc vào UserService
container.register('UserController', UserController, ['UserService']);

module.exports = container;
