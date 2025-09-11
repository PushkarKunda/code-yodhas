const rides = [];

export const bookRide = (req, res) => {
	const ride = {
		id: `r_${Date.now()}`,
		...req.body,
		status: 'pending',
		createdAt: new Date().toISOString()
	};
	rides.push(ride);
	return res.status(201).json(ride);
};

export const getStudentRides = (req, res) => {
	const { studentId } = req.params;
	return res.json(rides.filter(r => r.studentId === studentId));
};

export const acceptRide = (req, res) => {
	const { rideId } = req.params;
	const { driverId, driverName, driverPhone, driverLocation, vehicleNumber, licenseNumber } = req.body || {};
	const ride = rides.find(r => r.id === rideId);
	if (!ride) return res.status(404).json({ error: 'Ride not found' });
	
	// Sample driver data for testing (if not provided)
	const sampleDrivers = [
		{
			driverId: 'drv_001',
			driverName: 'Raju Kumar',
			driverPhone: '+91 9876543212',
			vehicleNumber: 'AP03 AB 1234',
			licenseNumber: 'DL123456789'
		},
		{
			driverId: 'drv_002',
			driverName: 'Suresh Reddy',
			driverPhone: '+91 9876543213',
			vehicleNumber: 'AP03 CD 5678',
			licenseNumber: 'DL987654321'
		}
	];
	
	// Use provided data or sample data
	const selectedDriver = sampleDrivers[Math.floor(Math.random() * sampleDrivers.length)];
	
	// Update ride with driver details
	ride.status = 'accepted';
	ride.driverId = driverId || selectedDriver.driverId;
	ride.driverName = driverName || selectedDriver.driverName;
	ride.driverPhone = driverPhone || selectedDriver.driverPhone;
	ride.driverLocation = driverLocation || { lat: 13.6500, lng: 79.4200 };
	ride.vehicleNumber = vehicleNumber || selectedDriver.vehicleNumber;
	ride.licenseNumber = licenseNumber || selectedDriver.licenseNumber;
	ride.acceptedAt = new Date().toISOString();
	
	console.log('Ride accepted with driver details:', {
		rideId: ride.id,
		driverName: ride.driverName,
		vehicleNumber: ride.vehicleNumber,
		driverPhone: ride.driverPhone
	});
	
	return res.json({
		success: true,
		ride: ride,
		message: 'Ride accepted successfully'
	});
};

export const updateRideStatus = (req, res) => {
	const { rideId } = req.params;
	const { status } = req.body || {};
	const ride = rides.find(r => r.id === rideId);
	if (!ride) return res.status(404).json({ error: 'Ride not found' });
	ride.status = status || ride.status;
	return res.json(ride);
};

export const getRideDetails = (req, res) => {
	const { rideId } = req.params;
	const ride = rides.find(r => r.id === rideId);
	if (!ride) return res.status(404).json({ error: 'Ride not found' });
	return res.json({
		success: true,
		ride: ride
	});
};

// Test endpoint to simulate driver acceptance
export const testDriverAccept = (req, res) => {
	const { rideId } = req.params;
	const ride = rides.find(r => r.id === rideId);
	if (!ride) return res.status(404).json({ error: 'Ride not found' });
	
	// Simulate driver acceptance
	const sampleDrivers = [
		{
			driverId: 'drv_001',
			driverName: 'Raju Kumar',
			driverPhone: '+91 9876543212',
			vehicleNumber: 'AP03 AB 1234',
			licenseNumber: 'DL123456789'
		},
		{
			driverId: 'drv_002',
			driverName: 'Suresh Reddy',
			driverPhone: '+91 9876543213',
			vehicleNumber: 'AP03 CD 5678',
			licenseNumber: 'DL987654321'
		}
	];
	
	const selectedDriver = sampleDrivers[Math.floor(Math.random() * sampleDrivers.length)];
	
	// Update ride with driver details
	ride.status = 'accepted';
	ride.driverId = selectedDriver.driverId;
	ride.driverName = selectedDriver.driverName;
	ride.driverPhone = selectedDriver.driverPhone;
	ride.driverLocation = { lat: 13.6500, lng: 79.4200 };
	ride.vehicleNumber = selectedDriver.vehicleNumber;
	ride.licenseNumber = selectedDriver.licenseNumber;
	ride.acceptedAt = new Date().toISOString();
	
	return res.json({
		success: true,
		ride: ride,
		message: 'Test driver acceptance successful'
	});
};
