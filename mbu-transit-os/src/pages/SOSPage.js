import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const SOSPage = () => {
  const { user } = useAuth();
  const [location, setLocation] = useState(null);
  const [nearestStation, setNearestStation] = useState(null);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [alertMessage, setAlertMessage] = useState('');
  const [isAlertSent, setIsAlertSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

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
        setIsAlertSent(true);
        setCountdown(10);
      } else {
        alert('Failed to send SOS alert. Please try again.');
      }
    } catch (error) {
      console.error('Error creating SOS alert:', error);
      alert('Failed to send SOS alert. Please try again.');
    }
  };

  // Call emergency number
  const callEmergency = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  // Initialize location and contacts
  useEffect(() => {
    getCurrentLocation();
    getEmergencyContacts();
  }, []);

  // Find nearest police station when location is available
  useEffect(() => {
    if (location) {
      findNearestPoliceStation();
    }
  }, [location]);

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  return React.createElement('div', {
    className: 'min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-orange-50'
  }, [
    // Header
    React.createElement('div', {
      key: 'header',
      className: 'bg-white/90 backdrop-blur-sm shadow-lg p-6 border-b border-red-200'
    }, [
      React.createElement('div', {
        key: 'header-content',
        className: 'flex items-center justify-center'
      }, [
        React.createElement('div', {
          key: 'title-section',
          className: 'text-center'
        }, [
          React.createElement('div', {
            key: 'icon',
            className: 'w-16 h-16 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4'
          }, [
            React.createElement('span', {
              key: 'sos-icon',
              className: 'text-white text-3xl'
            }, '🚨')
          ]),
          React.createElement('h1', {
            key: 'title',
            className: 'text-4xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent mb-2'
          }, 'Emergency SOS'),
          React.createElement('p', {
            key: 'subtitle',
            className: 'text-gray-600 text-lg'
          }, 'Quick access to emergency services and safety resources')
        ])
      ])
    ]),

    // Main Content
    React.createElement('div', {
      key: 'content',
      className: 'p-6 max-w-4xl mx-auto'
    }, [
      // Alert Status
      isAlertSent && React.createElement('div', {
        key: 'alert-status',
        className: 'bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6'
      }, [
        React.createElement('div', {
          key: 'status-content',
          className: 'flex items-center justify-between'
        }, [
          React.createElement('div', {
            key: 'status-text'
          }, [
            React.createElement('div', {
              key: 'status-title',
              className: 'font-bold text-lg'
            }, '✅ SOS Alert Sent Successfully!'),
            React.createElement('div', {
              key: 'status-desc',
              className: 'text-sm'
            }, 'Emergency services have been notified. Help is on the way.')
          ]),
          countdown > 0 && React.createElement('div', {
            key: 'countdown',
            className: 'text-2xl font-bold text-green-600'
          }, countdown)
        ])
      ]),

      // Location Information
      React.createElement('div', {
        key: 'location-card',
        className: 'bg-white rounded-2xl shadow-xl p-6 mb-6 border border-blue-200'
      }, [
        React.createElement('div', {
          key: 'location-header',
          className: 'flex items-center mb-4'
        }, [
          React.createElement('div', {
            key: 'location-icon',
            className: 'w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-3'
          }, [
            React.createElement('span', {
              key: 'location-symbol',
              className: 'text-white text-sm'
            }, '📍')
          ]),
          React.createElement('h2', {
            key: 'location-title',
            className: 'text-xl font-bold text-gray-800'
          }, 'Your Current Location')
        ]),
        React.createElement('div', {
          key: 'location-info',
          className: 'text-gray-600'
        }, location ? 
          `Latitude: ${location.lat.toFixed(6)}, Longitude: ${location.lng.toFixed(6)}` :
          'Getting your location...'
    )]),

      // Nearest Police Station
      nearestStation && React.createElement('div', {
        key: 'police-card',
        className: 'bg-white rounded-2xl shadow-xl p-6 mb-6 border border-green-200'
      }, [
        React.createElement('div', {
          key: 'police-header',
          className: 'flex items-center mb-4'
        }, [
          React.createElement('div', {
            key: 'police-icon',
            className: 'w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3'
          }, [
            React.createElement('span', {
              key: 'police-symbol',
              className: 'text-white text-sm'
            }, '👮')
          ]),
          React.createElement('h2', {
            key: 'police-title',
            className: 'text-xl font-bold text-gray-800'
          }, 'Nearest Police Station')
        ]),
        React.createElement('div', {
          key: 'police-info',
          className: 'space-y-2'
        }, [
          React.createElement('div', {
            key: 'police-name',
            className: 'font-semibold text-gray-800'
          }, nearestStation.name),
          React.createElement('div', {
            key: 'police-address',
            className: 'text-gray-600 text-sm'
          }, nearestStation.address),
          React.createElement('div', {
            key: 'police-distance',
            className: 'text-green-600 font-semibold'
          }, `${nearestStation.distance} km away`),
          React.createElement('button', {
            key: 'call-police',
            onClick: () => callEmergency(nearestStation.phone),
            className: 'bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors mt-2'
          }, [
            React.createElement('span', {
              key: 'call-icon',
              className: 'mr-2'
            }, '📞'),
            'Call Police'
          ])
        ])
      ]),

      // Emergency Message
      React.createElement('div', {
        key: 'message-card',
        className: 'bg-white rounded-2xl shadow-xl p-6 mb-6 border border-orange-200'
      }, [
        React.createElement('div', {
          key: 'message-header',
          className: 'flex items-center mb-4'
        }, [
          React.createElement('div', {
            key: 'message-icon',
            className: 'w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3'
          }, [
            React.createElement('span', {
              key: 'message-symbol',
              className: 'text-white text-sm'
            }, '✍️')
          ]),
          React.createElement('h2', {
            key: 'message-title',
            className: 'text-xl font-bold text-gray-800'
          }, 'Emergency Message')
        ]),
        React.createElement('textarea', {
          key: 'message-input',
          value: alertMessage,
          onChange: (e) => setAlertMessage(e.target.value),
          placeholder: 'Describe your emergency situation (optional)...',
          className: 'w-full p-4 border border-gray-300 rounded-lg resize-none h-24',
          rows: 3
        })
      ]),

      // Emergency Contacts
      React.createElement('div', {
        key: 'contacts-card',
        className: 'bg-white rounded-2xl shadow-xl p-6 mb-6 border border-red-200'
      }, [
        React.createElement('div', {
          key: 'contacts-header',
          className: 'flex items-center mb-4'
        }, [
          React.createElement('div', {
            key: 'contacts-icon',
            className: 'w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-3'
          }, [
            React.createElement('span', {
              key: 'contacts-symbol',
              className: 'text-white text-sm'
            }, '📞')
          ]),
          React.createElement('h2', {
            key: 'contacts-title',
            className: 'text-xl font-bold text-gray-800'
          }, 'Emergency Contacts')
        ]),
        React.createElement('div', {
          key: 'contacts-grid',
          className: 'grid md:grid-cols-2 gap-4'
        }, emergencyContacts.map(contact => 
          React.createElement('div', {
            key: contact.id,
            className: 'bg-red-50 rounded-lg p-4 border border-red-200'
          }, [
            React.createElement('div', {
              key: 'contact-name',
              className: 'font-semibold text-red-800 mb-1'
            }, contact.name),
            React.createElement('div', {
              key: 'contact-desc',
              className: 'text-sm text-red-600 mb-2'
            }, contact.description),
            React.createElement('button', {
              key: 'contact-call',
              onClick: () => callEmergency(contact.phone),
              className: 'bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors'
            }, [
              React.createElement('span', {
                key: 'call-icon',
                className: 'mr-1'
              }, '📞'),
              contact.phone
            ])
          ])
        ))
      ]),

      // SOS Button
      React.createElement('div', {
        key: 'sos-button-container',
        className: 'text-center'
      }, [
        React.createElement('button', {
          key: 'sos-button',
          onClick: createSOSAlert,
          disabled: isAlertSent,
          className: `w-32 h-32 rounded-full text-white font-bold text-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-2xl ${
            isAlertSent 
              ? 'bg-gray-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 animate-pulse'
          }`
        }, [
          React.createElement('span', {
            key: 'sos-text',
            className: 'text-4xl'
          }, isAlertSent ? '✅' : 'SOS')
        ]),
        React.createElement('p', {
          key: 'sos-instruction',
          className: 'text-gray-600 mt-4 text-lg'
        }, isAlertSent ? 'Alert sent! Help is on the way.' : 'Click to send emergency alert')
      ])
    ])
  ]);
};

export default SOSPage;
