import { IsEmail, IsOptional, IsString, MinLength } from "class-validator";

export class UpdateUserDto {
    @IsOptional()
    @IsString({ message: 'validation.name_string' })
    @MinLength(3, { message: 'validation.name_min' })
    name?: string;

    @IsOptional()
    @IsEmail({}, { message: 'validation.email_invalid' })
    email?: string;
}
