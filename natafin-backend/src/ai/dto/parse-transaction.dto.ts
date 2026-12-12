import {
  IsString,
  MaxLength,
  MinLength,
  Matches,
} from 'class-validator'

export class ParseTransactionDto {
  @IsString({
    message: 'Teks transaksi harus berupa teks.',
  })
  @MinLength(3, {
    message: 'Teks transaksi minimal 3 karakter.',
  })
  @MaxLength(500, {
    message: 'Teks transaksi maksimal 500 karakter.',
  })
  @Matches(/\S/, {
    message: 'Teks transaksi tidak boleh kosong.',
  })
  text!: string
}
