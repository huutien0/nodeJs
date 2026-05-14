import { injectable } from "tsyringe";
import { Repository } from "typeorm";
import { User } from "../entities/User";
import { AppDataSource } from "../config/database";

@injectable()
export class UserRepository {
    private ormRepository: Repository<User>;

    constructor() {
        this.ormRepository = AppDataSource.getRepository(User);
    }

    async findAll(): Promise<User[]> {
        return this.ormRepository.find();
    }

    async findById(id: number): Promise<User | null> {
        return this.ormRepository.findOneBy({ id });
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.ormRepository.findOneBy({ email });
    }

    async create(userData: Partial<User>): Promise<User> {
        const user = this.ormRepository.create(userData);
        return this.ormRepository.save(user);
    }

    async update(id: number, userData: Partial<User>): Promise<User | null> {
        const user = await this.findById(id);
        if (!user) return null;

        // Ghi đè các trường được truyền vào
        Object.assign(user, userData);
        return this.ormRepository.save(user);
    }
}
