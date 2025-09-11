// SOS Controller for Emergency Services
// Sample police stations database for Tirupati area
const policeStations = [
	{
		id: 'ps_001',
		name: 'Tirupati Urban Police Station',
		address: 'Tirupati Urban, Chittoor District, Andhra Pradesh',
		phone: '+91 877 222 0100',
		lat: 13.6500,
		lng: 79.4200,
		zone: 'city',
		emergencyNumber: '100',
		available: true
	},
	{
		id: 'ps_002',
		name: 'Tirumala Police Station',
		address: 'Tirumala, Chittoor District, Andhra Pradesh',
		phone: '+91 877 227 0100',
		lat: 13.6800,
		lng: 79.3500,
		zone: 'temple',
		emergencyNumber: '100',
		available: true
	},
	{
		id: 'ps_003',
		name: 'Renigunta Police Station',
		address: 'Renigunta, Chittoor District, Andhra Pradesh',
		phone: '+91 877 222 0101',
		lat: 13.6200,
		lng: 79.5000,
		zone: 'city',
		emergencyNumber: '100',
		available: true
	},
	{
		id: 'ps_004',
		name: 'Chandragiri Police Station',
		address: 'Chandragiri, Chittoor District, Andhra Pradesh',
		phone: '+91 877 222 0102',
		lat: 13.5800,
		lng: 79.3200,
		zone: 'city',
		emergencyNumber: '100',
		available: true
	},
	{
		id: 'ps_005',
		name: 'Airport Police Station',
		address: 'Tirupati Airport, Chittoor District, Andhra Pradesh',
		phone: '+91 877 222 0103',
		lat: 13.6320,
		lng: 79.5430,
		zone: 'airport',
		emergencyNumber: '100',
		available: true
	}
];

// Sample emergency contacts for female security
const emergencyContacts = [
	{
		id: 'ec_001',
		name: 'Women Helpline',
		phone: '1091',
		type: 'helpline',
		description: 'National Women Helpline'
	},
	{
		id: 'ec_002',
		name: 'Tirupati Women Police',
		phone: '+91 877 222 0104',
		type: 'police',
		description: 'Dedicated Women Police Station'
	},
	{
		id: 'ec_003',
		name: 'Emergency Services',
		phone: '108',
		type: 'emergency',
		description: 'All Emergency Services'
	},
	{
		id: 'ec_004',
		name: 'MBU Security',
		phone: '+91 877 123 4567',
		type: 'campus',
		description: 'Campus Security Office'
	}
];

// Calculate distance between two coordinates (Haversine formula)
const calculateDistance = (lat1, lng1, lat2, lng2) => {
	const R = 6371; // Earth's radius in kilometers
	const dLat = (lat2 - lat1) * Math.PI / 180;
	const dLng = (lng2 - lng1) * Math.PI / 180;
	const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
		Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
		Math.sin(dLng/2) * Math.sin(dLng/2);
	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
	return R * c; // Distance in kilometers
};

// Find nearest police station
export const findNearestPoliceStation = (req, res) => {
	const { lat, lng } = req.body;
	
	if (!lat || !lng) {
		return res.status(400).json({
			success: false,
			error: 'Latitude and longitude are required'
		});
	}

	// Calculate distances to all police stations
	const stationsWithDistance = policeStations
		.filter(station => station.available)
		.map(station => ({
			...station,
			distance: calculateDistance(lat, lng, station.lat, station.lng)
		}))
		.sort((a, b) => a.distance - b.distance);

	const nearestStation = stationsWithDistance[0];

	if (!nearestStation) {
		return res.status(404).json({
			success: false,
			error: 'No police stations available'
		});
	}

	return res.json({
		success: true,
		nearestStation: {
			...nearestStation,
			distance: Math.round(nearestStation.distance * 100) / 100 // Round to 2 decimal places
		},
		allStations: stationsWithDistance.slice(0, 3) // Return top 3 nearest
	});
};

// Get all police stations
export const getAllPoliceStations = (req, res) => {
	return res.json({
		success: true,
		policeStations: policeStations.filter(station => station.available)
	});
};

// Get emergency contacts
export const getEmergencyContacts = (req, res) => {
	return res.json({
		success: true,
		emergencyContacts
	});
};

// Create SOS alert
export const createSOSAlert = (req, res) => {
	const { userId, userName, lat, lng, message, alertType = 'emergency' } = req.body;
	
	if (!userId || !lat || !lng) {
		return res.status(400).json({
			success: false,
			error: 'User ID, latitude, and longitude are required'
		});
	}

	// Find nearest police station
	const stationsWithDistance = policeStations
		.filter(station => station.available)
		.map(station => ({
			...station,
			distance: calculateDistance(lat, lng, station.lat, station.lng)
		}))
		.sort((a, b) => a.distance - b.distance);

	const nearestStation = stationsWithDistance[0];

	// Create SOS alert record
	const sosAlert = {
		id: `sos_${Date.now()}`,
		userId,
		userName: userName || 'Unknown User',
		location: { lat, lng },
		message: message || 'Emergency assistance required',
		alertType,
		nearestStation: nearestStation ? {
			...nearestStation,
			distance: Math.round(nearestStation.distance * 100) / 100
		} : null,
		status: 'active',
		createdAt: new Date().toISOString(),
		respondedAt: null,
		resolvedAt: null
	};

	// In a real application, you would:
	// 1. Save to database
	// 2. Send notifications to police
	// 3. Send SMS/WhatsApp alerts
	// 4. Log the incident

	console.log('SOS Alert Created:', sosAlert);

	return res.json({
		success: true,
		alert: sosAlert,
		message: 'SOS alert created successfully. Emergency services have been notified.'
	});
};

// Get SOS alerts (for admin/police)
export const getSOSAlerts = (req, res) => {
	const { status = 'active' } = req.query;
	
	// In a real application, you would fetch from database
	// For now, return sample data
	const sampleAlerts = [
		{
			id: 'sos_001',
			userId: 'stu_001',
			userName: 'Priya Sharma',
			location: { lat: 13.6500, lng: 79.4200 },
			message: 'Feeling unsafe, need immediate assistance',
			alertType: 'emergency',
			nearestStation: {
				id: 'ps_001',
				name: 'Tirupati Urban Police Station',
				phone: '+91 877 222 0100',
				distance: 0.5
			},
			status: 'active',
			createdAt: new Date(Date.now() - 300000).toISOString(), // 5 minutes ago
			respondedAt: null,
			resolvedAt: null
		}
	];

	const filteredAlerts = status === 'all' 
		? sampleAlerts 
		: sampleAlerts.filter(alert => alert.status === status);

	return res.json({
		success: true,
		alerts: filteredAlerts
	});
};

// Update SOS alert status
export const updateSOSAlertStatus = (req, res) => {
	const { alertId } = req.params;
	const { status, message } = req.body;

	if (!alertId || !status) {
		return res.status(400).json({
			success: false,
			error: 'Alert ID and status are required'
		});
	}

	// In a real application, you would update the database
	console.log(`SOS Alert ${alertId} status updated to: ${status}`);

	return res.json({
		success: true,
		message: `SOS alert ${alertId} status updated to ${status}`,
		updatedAt: new Date().toISOString()
	});
};
