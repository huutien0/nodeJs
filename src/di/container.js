class Container {
    constructor() {
        this.services = new Map();
        this.instances = new Map();
    }

    // Đăng ký một service vào container
    register(name, definition, dependencies = []) {
        this.services.set(name, { definition, dependencies });
    }

    // Lấy một service ra từ container (tự động resolve các dependency)
    resolve(name) {
        // Nếu đã khởi tạo (singleton) thì trả về instance đó
        if (this.instances.has(name)) {
            return this.instances.get(name);
        }

        const service = this.services.get(name);
        if (!service) {
            throw new Error(`Service ${name} không được tìm thấy trong DI Container`);
        }

        // Lấy các dependency của service này đệ quy
        const resolvedDependencies = service.dependencies.map(dep => this.resolve(dep));
        
        // Khởi tạo instance với các dependency đã được tiêm (inject)
        const instance = new service.definition(...resolvedDependencies);
        
        // Lưu lại instance để tái sử dụng
        this.instances.set(name, instance);
        
        return instance;
    }
}

module.exports = new Container();
