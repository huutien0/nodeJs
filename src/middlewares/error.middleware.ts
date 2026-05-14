import { Request, Response, NextFunction } from "express";
import { AppError } from "../core/AppError";

export function globalErrorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    // 1. Nếu là lỗi do Business Logic quăng ra (AppError, NotFoundError...)
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            error: req.t ? req.t(err.messageKey) : err.messageKey
        });
    }

    // 2. Nếu là các lỗi hệ thống không lường trước (Database rớt, Syntax error...)
    console.error("🔥 Lỗi hệ thống nội bộ:", err);
    return res.status(500).json({
        success: false,
        error: req.t ? req.t('validation.invalid_data') : "Lỗi hệ thống nội bộ"
    });
}
