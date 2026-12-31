import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class LoginDto {
    @IsNotEmpty({ message: "email is requird" })
    @IsEmail({}, { message: "Please enter a valid email" })
    email!: string;

    @IsNotEmpty({ message: "Password is requird" })
    @MinLength(8, { message: "Password must be 8 character long" })
    password!: string;
}