export type Parameter = {
    name: string
    in: 'path' | 'query' | 'header' | 'cookie'
    required: boolean
    schema?: any
}

export type Operation = {
    operationId: string
    method: string
    path: string
    tags: string[]
    summary?: string
    parameters?: Parameter[]
    requestBody?: any
    responses?: Record<string, any>
}

export default Operation
