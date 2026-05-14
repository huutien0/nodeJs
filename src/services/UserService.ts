import { injectable, inject } from "tsyringe";
import { UserRepository } from "../repositories/UserRepository";
import { User } from "../entities/User";
import { CreateUserDto } from "../dtos/CreateUserDto";
import { UpdateUserDto } from "../dtos/UpdateUserDto";
import { BadRequestError, NotFoundError } from "../core/AppError";

@injectable()
export class UserService {
    constructor(
        @inject(UserRepository) private userRepository: UserRepository
    ) {}

    async getAllUsers(): Promise<User[]> {
        return this.userRepository.findAll();
    }

    async getUserById(id: number): Promise<User | null> {
        return this.userRepository.findById(id);
    }

    async createUser(data: CreateUserDto): Promise<User> {
        const existUser = await this.userRepository.findByEmail(data.email);
        if (existUser) {
            // Ném lỗi chuẩn kèm mã lỗi tự động được gán
            throw new BadRequestError('user.email_exists');
        }

        return this.userRepository.create(data);
    }

    async updateUser(id: number, data: UpdateUserDto): Promise<User> {
        const user = await this.userRepository.findById(id);
        if (!user) {
            throw new NotFoundError('user.not_found');
        }

        if (data.email && data.email !== user.email) {
            const existEmail = await this.userRepository.findByEmail(data.email);
            if (existEmail) {
                throw new BadRequestError('user.email_exists');
            }
        }

        const updatedUser = await this.userRepository.update(id, data);
        if (!updatedUser) {
            throw new NotFoundError('user.not_found');
        }

        return updatedUser;
    }
}
