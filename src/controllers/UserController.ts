import { injectable, inject } from "tsyringe";
import { Request } from "express";
import { UserService } from "../services/UserService";
import { CreateUserDto } from "../dtos/CreateUserDto";
import { UpdateUserDto } from "../dtos/UpdateUserDto";
import { asyncHandler } from "../utils/asyncHandler";
import { ApiResponse } from "../utils/response";
import { NotFoundError } from "../core/AppError";

@injectable()
export class UserController {
    constructor(
        @inject(UserService) private userService: UserService
    ) {}

    getAll = asyncHandler(async () => {
        const users = await this.userService.getAllUsers();
        // Chỉ truyền data và Status Code
        return ApiResponse.data(users, 200);
    });

    getById = asyncHandler(async (req: Request) => {
        const user = await this.userService.getUserById(Number(req.params.id));
        if (!user) {
            throw new NotFoundError('user.not_found');
        }
        return ApiResponse.data(user, 200);
    });

    create = asyncHandler(async (req: Request) => {
        const dto: CreateUserDto = req.body;
        const user = await this.userService.createUser(dto);
        
        // Gọi hàm truyền vào đúng thứ bạn cần: Message, Data, và Status Code
        return ApiResponse.success('user.created_success', user, 201);
    });

    update = asyncHandler(async (req: Request) => {
        const id = Number(req.params.id);
        const dto: UpdateUserDto = req.body;
        const updatedUser = await this.userService.updateUser(id, dto);

        // Gọi hàm truyền vào: Message, Data, và Status Code
        return ApiResponse.success('user.updated_success', updatedUser, 200);
    });
}
