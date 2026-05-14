export class AppError extends Error {
    constructor(
        public messageKey: string,
        public statusCode: number = 400
    ) {
        super(messageKey);
        Object.setPrototypeOf(this, AppError.prototype);
    }
}

// Lỗi 404 - Không tìm thấy
export class NotFoundError extends AppError {
    constructor(messageKey: string) {
        super(messageKey, 404);
    }
}

// Lỗi 400 - Dữ liệu/Logic không hợp lệ
export class BadRequestError extends AppError {
    constructor(messageKey: string) {
        super(messageKey, 400);
    }
}
