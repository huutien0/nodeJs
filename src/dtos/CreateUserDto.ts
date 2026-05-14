import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateUserDto {
    @IsNotEmpty({ message: 'validation.name_required' })
    @IsString({ message: 'validation.name_string' })
    @MinLength(3, { message: 'validation.name_min' })
    name!: string;

    @IsNotEmpty({ message: 'validation.email_required' })
    @IsEmail({}, { message: 'validation.email_invalid' })
    email!: string;
}
