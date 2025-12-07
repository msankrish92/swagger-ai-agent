import { Request, Response, NextFunction } from 'express'
import logger from '../../infrastructure/logging/Logger'

export default function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    logger.error('Unhandled error: %o', err)

    if (err && err.status && err.message) {
        res.status(err.status).json({ error: err.message, details: err.details || null })
        return
    }

    res.status(500).json({ error: 'Internal Server Error' })
}
