import { Router } from "express";
import { container } from "tsyringe";
import { UserController } from "../controllers/UserController";
import { validateDto } from "../middlewares/validate.middleware";
import { CreateUserDto } from "../dtos/CreateUserDto";
import { UpdateUserDto } from "../dtos/UpdateUserDto";

const router = Router();

const userController = container.resolve(UserController);

router.get('/', userController.getAll);
router.get('/:id', userController.getById);
router.post('/', validateDto(CreateUserDto), userController.create);

// Thêm Route Update (PUT/PATCH) có gắn Validation cho UpdateUserDto
router.put('/:id', validateDto(UpdateUserDto), userController.update);

export default router;
