import {
  IsEmail,
  IsString,
  MinLength,
  MaxLength,
} from 'class-validator'

export class RegisterDto {
  @IsEmail({}, {
    message: 'Format email tidak valid.',
  })
  email!: string

  @IsString({
    message: 'Password harus berupa teks.',
  })
  @MinLength(8, {
    message: 'Password minimal 8 karakter.',
  })
  @MaxLength(72, {
    message: 'Password maksimal 72 karakter.',
  })
  password!: string
}
