import http from 'http'
import createApp from './app'
import config from './config'
import logger from '../infrastructure/logging/Logger'

const app = createApp()
const server = http.createServer(app)

const start = async () => {
    const port = config.port || 3000
    server.listen(port, () => {
        logger.info('Server listening on port %d', port)
    })
}

const shutdown = async () => {
    logger.info('Shutting down server')
    server.close((err) => {
        if (err) {
            logger.error('Error closing server: %o', err)
            process.exit(1)
        }
        process.exit(0)
    })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

if (require.main === module) {
    start().catch((err) => {
        logger.error('Failed to start: %o', err)
        process.exit(1)
    })
}

export { start, shutdown }
