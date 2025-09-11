import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const SOSButton = () => {
  const { user } = useAuth();
  const [isActive, setIsActive] = useState(false);
  const [location, setLocation] = useState(null);
  const [nearestStation, setNearestStation] = useState(null);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [showContacts, setShowContacts] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  // Get user's current location
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          // Fallback to MBU campus coordinates
          setLocation({
            lat: 13.6236179,
            lng: 79.2810435
          });
        }
      );
    } else {
      // Fallback to MBU campus coordinates
      setLocation({
        lat: 13.6236179,
        lng: 79.2810435
      });
    }
  };

  // Find nearest police station
  const findNearestPoliceStation = async () => {
    if (!location) return;

    try {
      const response = await fetch('http://localhost:3001/api/sos/nearest-police', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(location)
      });

      const data = await response.json();
      if (data.success) {
        setNearestStation(data.nearestStation);
      }
    } catch (error) {
      console.error('Error finding nearest police station:', error);
    }
  };

  // Get emergency contacts
  const getEmergencyContacts = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/sos/emergency-contacts');
      const data = await response.json();
      if (data.success) {
        setEmergencyContacts(data.emergencyContacts);
      }
    } catch (error) {
      console.error('Error getting emergency contacts:', error);
    }
  };

  // Create SOS alert
  const createSOSAlert = async () => {
    if (!location) {
      alert('Location not available. Please enable location services.');
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/api/sos/alert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user?.id,
          userName: user?.name,
          lat: location.lat,
          lng: location.lng,
          message: alertMessage || 'Emergency assistance required',
          alertType: 'emergency'
        })
      });

      const data = await response.json();
      if (data.success) {
        alert('SOS Alert sent! Emergency services have been notified.');
        setIsActive(false);
        setAlertMessage('');
      } else {
        alert('Failed to send SOS alert. Please try again.');
      }
    } catch (error) {
      console.error('Error creating SOS alert:', error);
      alert('Failed to send SOS alert. Please try again.');
    }
  };

  // Handle SOS button click
  const handleSOSClick = () => {
    if (!isActive) {
      setIsActive(true);
      getCurrentLocation();
      getEmergencyContacts();
    } else {
      createSOSAlert();
    }
  };

  // Find nearest police station when location is available
  useEffect(() => {
    if (location) {
      findNearestPoliceStation();
    }
  }, [location]);

  // Auto-call emergency number
  const callEmergency = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  return React.createElement('div', {
    className: 'fixed bottom-6 right-6 z-50'
  }, [
    // Emergency Contacts Panel
    showContacts && React.createElement('div', {
      key: 'contacts-panel',
      className: 'absolute bottom-20 right-0 bg-white rounded-2xl shadow-2xl p-6 w-80 border border-red-200'
    }, [
      React.createElement('div', {
        key: 'contacts-header',
        className: 'flex items-center justify-between mb-4'
      }, [
        React.createElement('h3', {
          key: 'contacts-title',
          className: 'text-lg font-bold text-red-600'
        }, 'Emergency Contacts'),
        React.createElement('button', {
          key: 'close-btn',
          onClick: () => setShowContacts(false),
          className: 'text-gray-500 hover:text-gray-700 text-xl'
        }, '×')
      ]),
      React.createElement('div', {
        key: 'contacts-list',
        className: 'space-y-3'
      }, emergencyContacts.map(contact => 
        React.createElement('div', {
          key: contact.id,
          className: 'flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200'
        }, [
          React.createElement('div', {
            key: 'contact-info'
          }, [
            React.createElement('div', {
              key: 'contact-name',
              className: 'font-semibold text-red-800'
            }, contact.name),
            React.createElement('div', {
              key: 'contact-desc',
              className: 'text-sm text-red-600'
            }, contact.description)
          ]),
          React.createElement('button', {
            key: 'call-btn',
            onClick: () => callEmergency(contact.phone),
            className: 'bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors'
          }, 'Call')
        ])
      ))
    ]),

    // SOS Button
    React.createElement('button', {
      key: 'sos-button',
      onClick: handleSOSClick,
      className: `w-16 h-16 rounded-full text-white font-bold text-lg transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-2xl ${
        isActive 
          ? 'bg-red-600 hover:bg-red-700 animate-pulse' 
          : 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600'
      }`
    }, [
      React.createElement('span', {
        key: 'sos-text',
        className: 'text-2xl'
      }, isActive ? '🚨' : 'SOS')
    ]),

    // Emergency Message Input (when active)
    isActive && React.createElement('div', {
      key: 'message-panel',
      className: 'absolute bottom-20 right-0 bg-white rounded-2xl shadow-2xl p-6 w-80 border border-red-200'
    }, [
      React.createElement('div', {
        key: 'message-header',
        className: 'flex items-center justify-between mb-4'
      }, [
        React.createElement('h3', {
          key: 'message-title',
          className: 'text-lg font-bold text-red-600'
        }, 'Emergency Alert'),
        React.createElement('button', {
          key: 'cancel-btn',
          onClick: () => {
            setIsActive(false);
            setAlertMessage('');
          },
          className: 'text-gray-500 hover:text-gray-700 text-xl'
        }, '×')
      ]),
      
      React.createElement('div', {
        key: 'location-info',
        className: 'mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200'
      }, [
        React.createElement('div', {
          key: 'location-title',
          className: 'font-semibold text-blue-800 mb-1'
        }, 'Your Location'),
        React.createElement('div', {
          key: 'location-coords',
          className: 'text-sm text-blue-600'
        }, location ? `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}` : 'Getting location...')
      ]),

      nearestStation && React.createElement('div', {
        key: 'police-info',
        className: 'mb-4 p-3 bg-green-50 rounded-lg border border-green-200'
      }, [
        React.createElement('div', {
          key: 'police-title',
          className: 'font-semibold text-green-800 mb-1'
        }, 'Nearest Police Station'),
        React.createElement('div', {
          key: 'police-name',
          className: 'text-sm text-green-600 mb-1'
        }, nearestStation.name),
        React.createElement('div', {
          key: 'police-distance',
          className: 'text-sm text-green-600'
        }, `${nearestStation.distance} km away`)
      ]),

      React.createElement('div', {
        key: 'message-input',
        className: 'mb-4'
      }, [
        React.createElement('label', {
          key: 'message-label',
          className: 'block text-sm font-medium text-gray-700 mb-2'
        }, 'Emergency Message (Optional)'),
        React.createElement('textarea', {
          key: 'message-textarea',
          value: alertMessage,
          onChange: (e) => setAlertMessage(e.target.value),
          placeholder: 'Describe your emergency...',
          className: 'w-full p-3 border border-gray-300 rounded-lg resize-none',
          rows: 3
        })
      ]),

      React.createElement('div', {
        key: 'action-buttons',
        className: 'flex space-x-3'
      }, [
        React.createElement('button', {
          key: 'send-alert',
          onClick: createSOSAlert,
          className: 'flex-1 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition-colors'
        }, [
          React.createElement('span', {
            key: 'send-icon',
            className: 'mr-2'
          }, '🚨'),
          'Send Alert'
        ]),
        React.createElement('button', {
          key: 'show-contacts',
          onClick: () => setShowContacts(!showContacts),
          className: 'flex-1 bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors'
        }, [
          React.createElement('span', {
            key: 'contacts-icon',
            className: 'mr-2'
          }, '📞'),
          'Contacts'
        ])
      ])
    ])
  ]);
};

export default SOSButton;
