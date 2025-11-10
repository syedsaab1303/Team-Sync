// teamsync/src/users/dto/update-user.dto.ts
import { IsString, IsEmail, MinLength } from 'class-validator';

export class UpdateUserDto {
  @IsEmail()
  email?: string;

  @IsString()
  name?: string;

  @IsString()
  @MinLength(6)
  password?: string;
}

