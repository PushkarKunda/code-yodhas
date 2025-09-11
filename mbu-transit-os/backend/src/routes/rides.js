import { Router } from 'express';
import { bookRide, getStudentRides, acceptRide, updateRideStatus, getRideDetails, testDriverAccept } from '../controllers/ridesController.js';

const router = Router();

router.post('/book', bookRide);
router.get('/student/:studentId', getStudentRides);
router.get('/:rideId', getRideDetails);
router.post('/:rideId/accept', acceptRide);
router.put('/:rideId/status', updateRideStatus);
router.post('/:rideId/test-accept', testDriverAccept);

export default router;
