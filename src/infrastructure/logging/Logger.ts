import { createLogger, format, transports } from 'winston'
import config from '../../core/config'

const logger = createLogger({
    level: config.logLevel || 'info',
    format: format.combine(
        format.timestamp(),
        format.errors({ stack: true }),
        format.splat(),
        format.json()
    ),
    transports: [
        new transports.Console({
            format: format.combine(format.colorize(), format.simple()),
        }),
    ],
})

export default logger
