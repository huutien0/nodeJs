class UserService {
    // Được tiêm (inject) repository thông qua DI
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async getAllUsers() {
        return await this.userRepository.findAll();
    }

    async getUserById(id) {
        return await this.userRepository.findById(Number(id));
    }

    async createUser(data) {
        if (!data.name || !data.email) {
            throw new Error('Name và email là bắt buộc');
        }

        const existUser = await this.userRepository.findByEmail(data.email);
        if (existUser) {
            throw new Error('Email đã tồn tại');
        }

        return await this.userRepository.create(data);
    }
}

module.exports = UserService;
