import 'dotenv/config'

const secret = process.env.JWT_SECRET

if (!secret || secret.length < 32) {
  throw new Error('JWT_SECRET harus tersedia dan minimal 32 karakter')
}

export const JWT_SECRET = secret
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN ?? '1d'
