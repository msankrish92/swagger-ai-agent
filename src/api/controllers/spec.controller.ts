import { Request, Response } from 'express'
import ingestSwagger from '../../application/spec/ingestSwagger.usecase'
import InMemorySpecRepository from '../../infrastructure/persistence/InMemorySpecRepository'

const repo = new InMemorySpecRepository()

const SpecController = {
    async importSpec(req: Request, res: Response) {
        const source = req.body?.source
        if (!source) return res.status(400).json({ error: 'source is required' })

        const spec = await ingestSwagger({ source, repo })
        res.status(201).json(spec)
    },

    async validateSpec(req: Request, res: Response) {
        res.json({ valid: true, issues: [] })
    },

    async getSpec(req: Request, res: Response) {
        const id = req.params.specId
        const spec = await repo.getById(id)
        if (!spec) return res.status(404).json({ error: 'spec not found' })
        res.json(spec)
    },

    async getOperations(req: Request, res: Response) {
        const id = req.params.specId
        const spec = await repo.getById(id)
        if (!spec) return res.status(404).json({ error: 'spec not found' })
        res.json(spec.operations || [])
    },
}

export default SpecController
