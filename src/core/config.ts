import path from 'path'
import fs from 'fs'
import env from './env'

type AppConfig = {
    port: number
    logLevel: string
}

const loadConfigFile = (name: string) => {
    const p = path.resolve(process.cwd(), 'config', `${name}.ts`)
    if (fs.existsSync(p)) {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        return require(p).default
    }
    return {}
}

const defaultConfig = loadConfigFile('default')
const envConfig = loadConfigFile(env.NODE_ENV)

const config: AppConfig = {
    port: env.PORT || defaultConfig.port || 3000,
    logLevel: env.LOG_LEVEL || defaultConfig.logLevel || 'info',
    ...defaultConfig,
    ...envConfig,
}

export default config

export type { AppConfig }
