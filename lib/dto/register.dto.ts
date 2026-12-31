import { IsEmail, IsIn, IsNotEmpty, MinLength } from "class-validator";

export class RegisterDto {
  @IsNotEmpty({ message: "Username is required" })
  username!: string;

  @IsNotEmpty({ message: "Email is required" })
  @IsEmail({}, { message: "Please enter a valid email address" })
  email!: string;

  @IsNotEmpty({ message: "Password is required" })
  @MinLength(8, {
    message: "Password must contain at least 8 characters",
  })
  password!: string;

  @IsNotEmpty({ message: "Please select your role" })
  @IsIn(["Caregiver", "Customer", "Admin"], {
    message: "Please select a valid role",
  })
  role!: string;
}
