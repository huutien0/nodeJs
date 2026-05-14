export class ApiResponse {
    static success(messageKey: string, data: any, statusCode: number = 200) {
        return {
            statusCode,
            messageKey,
            data
        };
    }

    // Dành cho các API chỉ cần trả về Dữ liệu thuần túy (ví dụ: get list)
    static data(data: any, statusCode: number = 200) {
        return {
            statusCode,
            data
        };
    }
}
