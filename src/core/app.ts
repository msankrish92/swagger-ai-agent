import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import routes from '../api/routes'
import requestLogger from './middlewares/requestLogger'
import errorHandler from './middlewares/errorHandler'

const createApp = () => {
    const app = express()
    app.use(helmet())
    app.use(cors())
    app.use(express.json())
    app.use(requestLogger)

    app.get('/health', (_req, res) => res.json({ status: 'ok' }))

    app.use('/api', routes)

    app.use(errorHandler)

    return app
}

export default createApp
