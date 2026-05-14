class BaseRepository {
    constructor(model) {
        this.model = model;
    }

    async findAll() {
        return this.model;
    }

    async findById(id) {
        return this.model.find(item => item.id === id);
    }

    async create(data) {
        const newItem = { id: Date.now(), ...data };
        this.model.push(newItem);
        return newItem;
    }

    async update(id, data) {
        const index = this.model.findIndex(item => item.id === id);
        if (index !== -1) {
            this.model[index] = { ...this.model[index], ...data };
            return this.model[index];
        }
        return null;
    }

    async delete(id) {
        const index = this.model.findIndex(item => item.id === id);
        if (index !== -1) {
            return this.model.splice(index, 1)[0];
        }
        return null;
    }
}

module.exports = BaseRepository;
