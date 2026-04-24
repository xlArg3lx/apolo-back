import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  fullName: string;

  @IsNotEmpty()
  documentNumber: string;

  @IsNotEmpty()
  branch: string;

  @IsNotEmpty()
  role: string;

  @MinLength(6)
  password: string;
}
