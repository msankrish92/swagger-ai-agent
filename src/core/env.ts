import fs from 'fs'
import path from 'path'
import dotenv from 'dotenv'

type NodeEnv = 'development' | 'test' | 'production'

const loadDotenv = () => {
    const base = path.resolve(process.cwd(), '.env')
    const env = process.env.NODE_ENV || 'development'
    const envFile = path.resolve(process.cwd(), `.env.${env}`)

    if (fs.existsSync(base)) {
        dotenv.config({ path: base })
    }

    if (fs.existsSync(envFile)) {
        dotenv.config({ path: envFile })
    }
}

loadDotenv()

export interface EnvVars {
    NODE_ENV: NodeEnv
    PORT: number
    LOG_LEVEL: string
}

const raw = process.env

const env: EnvVars = {
    NODE_ENV: (raw.NODE_ENV as NodeEnv) || 'development',
    PORT: raw.PORT ? Number(raw.PORT) : 3000,
    LOG_LEVEL: raw.LOG_LEVEL || 'info',
}

export default env
