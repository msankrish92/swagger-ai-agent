import Operation from './Operation'

export type NormalizedSpec = {
    id: string
    title: string
    version?: string
    servers?: string[]
    tags?: string[]
    operations: Operation[]
}

export default NormalizedSpec
