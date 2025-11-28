import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  Min,
  MaxLength,
  MinLength,
} from 'class-validator';

export class ManagerDto {
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsString()
  @MinLength(4)
  username: string;

  @IsNumber()
  @Min(18)
  age: number;

  @IsString()
  gender: string;

  @IsEmail()
  email: string;

  @IsNumber()
  phone: number;

  @IsString()
  @MaxLength(300)
  address: string;

  @IsString()
  @MinLength(6)
  password: string;
}

export class UpdatePhoneDto {
  @IsNumber()
  phone: number;
}
