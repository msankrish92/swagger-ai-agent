import { Router } from 'express'
import SpecController from '../controllers/spec.controller'

const router = Router()

router.post('/import', SpecController.importSpec)
router.post('/validate', SpecController.validateSpec)
router.get('/:specId', SpecController.getSpec)
router.get('/:specId/operations', SpecController.getOperations)

export default router
