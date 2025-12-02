import { IsEmail, IsNotEmpty, IsString} from "class-validator";

export class CreateUserDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  //@IsStrongPassword()
  password: string;

  @IsNotEmpty()
  @IsString()
  nickname: string;
}

