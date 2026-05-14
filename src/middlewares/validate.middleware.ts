import { Request, Response, NextFunction } from "express";
import { plainToInstance } from "class-transformer";
import { validate, ValidationError } from "class-validator";

export function validateDto(dtoClass: any) {
    return async (req: Request, res: Response, next: NextFunction) => {
        const dtoInstance = plainToInstance(dtoClass, req.body);
        const errors = await validate(dtoInstance);

        if (errors.length > 0) {
            // Dịch các key lỗi bằng hàm req.t của i18next
            const errorMessages = errors.map((error: ValidationError) => {
                const constraints = error.constraints || {};
                // constraintValue chính là các translation key (ví dụ: "validation.name_required")
                return Object.values(constraints).map(key => req.t(key)).join(', ');
            });

            return res.status(400).json({
                message: req.t('validation.invalid_data'),
                errors: errorMessages
            });
        }

        req.body = dtoInstance;
        next();
    };
}
