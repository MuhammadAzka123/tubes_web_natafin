export type ParsedTransactionCategoryType = 'income' | 'expense'

export type ParsedTransactionCategoryName =
  | 'Makanan'
  | 'Transportasi'
  | 'Pendidikan'
  | 'Tagihan'
  | 'Belanja'
  | 'Hiburan'
  | 'Uang Saku'
  | 'Gaji'
  | 'Lainnya'

export interface ParsedTransaction {
  description: string
  amount: number | null
  category: ParsedTransactionCategoryType
  category_name: ParsedTransactionCategoryName
  transaction_date: string
}
