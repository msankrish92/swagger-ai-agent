import SpecRepository from '../../domain/repositories/SpecRepository'
import NormalizedSpec from '../../domain/models/NormalizedSpec'
import { v4 as uuidv4 } from 'uuid'

type IngestInput = {
    source: any
    repo: SpecRepository
}

export default async function ingestSwagger({ source, repo }: IngestInput): Promise<NormalizedSpec> {
    // Minimal stub: create a NormalizedSpec with metadata from `source`.
    const spec: NormalizedSpec = {
        id: uuidv4(),
        title: source?.title || 'Imported Spec',
        version: source?.version || '1.0.0',
        servers: source?.servers ? [source.servers] : [],
        tags: [],
        operations: [],
    }

    return repo.save(spec)
}
