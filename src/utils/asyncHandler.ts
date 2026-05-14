import { Request, Response, NextFunction } from 'express';

export function asyncHandler(fn: (req: Request, res: Response, next: NextFunction) => Promise<any>) {
    return (req: Request, res: Response, next: NextFunction) => {
        fn(req, res, next)
            .then((result) => {
                if (result !== undefined && !res.headersSent) {
                    // Nếu Controller trả về Object có chứa cấu trúc quy định (statusCode, messageKey, data)
                    if (result && typeof result === 'object' && ('data' in result || 'messageKey' in result || 'statusCode' in result)) {
                        // Ưu tiên Status Code do Controller ấn định, nếu không truyền mới dùng mặc định
                        const statusCode = result.statusCode || (req.method === 'POST' ? 201 : 200);

                        return res.status(statusCode).json({
                            success: true,
                            message: result.messageKey ? req.t(result.messageKey) : undefined,
                            data: result.data !== undefined ? result.data : null
                        });
                    }

                    // Fallback nếu chỉ return dữ liệu thô
                    const statusCode = req.method === 'POST' ? 201 : 200;
                    return res.status(statusCode).json({
                        success: true,
                        data: result
                    });
                }
            })
            .catch(next);
    };
}
