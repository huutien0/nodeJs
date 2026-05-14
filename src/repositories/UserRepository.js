const BaseRepository = require('../core/BaseRepository');

// Mock Database (bạn có thể thay bằng Mongoose Model, Sequelize, TypeORM...)
const usersDB = [
    { id: 1, name: 'Nguyễn Văn A', email: 'a@example.com' },
    { id: 2, name: 'Trần Thị B', email: 'b@example.com' }
];

class UserRepository extends BaseRepository {
    constructor() {
        super(usersDB); // Truyền model vào BaseRepository
    }

    // Các hàm đặc thù cho User (nếu cần)
    async findByEmail(email) {
        return this.model.find(user => user.email === email);
    }
}

module.exports = UserRepository;
