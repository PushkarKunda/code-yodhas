import express from 'express';
import {
	findNearestPoliceStation,
	getAllPoliceStations,
	getEmergencyContacts,
	createSOSAlert,
	getSOSAlerts,
	updateSOSAlertStatus
} from '../controllers/sosController.js';

const router = express.Router();

// Find nearest police station based on coordinates
router.post('/nearest-police', findNearestPoliceStation);

// Get all available police stations
router.get('/police-stations', getAllPoliceStations);

// Get emergency contacts
router.get('/emergency-contacts', getEmergencyContacts);

// Create SOS alert
router.post('/alert', createSOSAlert);

// Get SOS alerts (for admin/police monitoring)
router.get('/alerts', getSOSAlerts);

// Update SOS alert status
router.put('/alerts/:alertId/status', updateSOSAlertStatus);

export default router;
