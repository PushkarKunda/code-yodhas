import React from 'react';

const BookingCard = ({ booking, onAccept, onReject, onCancel }) => {
  const {
    id,
    studentName,
    studentId,
    pickupLocation,
    destination,
    pickupZone,
    destinationZone,
    date,
    time,
    requestedTime,
    status,
    estimatedFare,
    femaleSecurity,
    driverId,
    driverName,
    driverPhone,
    driverLocation,
    vehicleNumber,
    licenseNumber,
    acceptedAt
  } = booking;

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'accepted': return 'status-accepted';
      case 'in-progress': return 'status-in-progress';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-default';
    }
  };

  return React.createElement('div', {
    className: 'booking-card'
  }, [
    React.createElement('div', {
      key: 'header',
      className: 'booking-header'
    }, [
      // Show driver info when accepted, student info when pending
      status === 'accepted' && driverName ? 
        React.createElement('div', { key: 'driver-info', className: 'student-info' }, [
          React.createElement('h3', {
            key: 'driver-name',
            className: 'student-name'
          }, driverName),
          React.createElement('p', {
            key: 'driver-vehicle',
            className: 'student-id'
          }, vehicleNumber ? `Vehicle: ${vehicleNumber}` : `Driver ID: ${driverId}`)
        ]) :
        React.createElement('div', { key: 'student-info', className: 'student-info' }, [
          React.createElement('h3', {
            key: 'name',
            className: 'student-name'
          }, studentName),
          React.createElement('p', {
            key: 'id',
            className: 'student-id'
          }, `ID: ${studentId}`)
        ]),
      React.createElement('span', {
        key: 'status',
        className: `status-badge ${getStatusColor(status)}`
      }, [
        React.createElement('span', {
          key: 'status-icon',
          className: 'status-icon'
        }, status === 'pending' ? '⏳' : status === 'accepted' ? '✅' : status === 'cancelled' ? '❌' : '🔄'),
        status.toUpperCase()
      ])
    ]),
    React.createElement('div', {
      key: 'locations',
      className: 'locations-section'
    }, [
      React.createElement('div', {
        key: 'pickup',
        className: 'location-item'
      }, [
        React.createElement('div', {
          key: 'pickup-dot',
          className: 'location-dot pickup-dot'
        }),
        React.createElement('div', { key: 'pickup-info', className: 'location-info' }, [
          React.createElement('p', {
            key: 'pickup-label',
            className: 'location-label'
          }, 'Pickup'),
          React.createElement('p', {
            key: 'pickup-location',
            className: 'location-name'
          }, pickupLocation),
          pickupZone && React.createElement('span', {
            key: 'pickup-zone',
            className: 'zone-badge pickup-zone'
          }, pickupZone)
        ])
      ]),
      React.createElement('div', {
        key: 'destination',
        className: 'location-item'
      }, [
        React.createElement('div', {
          key: 'dest-dot',
          className: 'location-dot destination-dot'
        }),
        React.createElement('div', { key: 'dest-info', className: 'location-info' }, [
          React.createElement('p', {
            key: 'dest-label',
            className: 'location-label'
          }, 'Destination'),
          React.createElement('p', {
            key: 'dest-location',
            className: 'location-name'
          }, destination),
          destinationZone && React.createElement('span', {
            key: 'dest-zone',
            className: 'zone-badge destination-zone'
          }, destinationZone)
        ])
      ])
    ]),
    React.createElement('div', {
      key: 'details',
      className: 'details-section'
    }, [
      React.createElement('div', {
        key: 'datetime-row',
        className: 'datetime-row'
      }, [
        React.createElement('div', { key: 'date', className: 'detail-item' }, [
          React.createElement('p', {
            key: 'date-label',
            className: 'detail-label'
          }, 'Ride Date'),
          React.createElement('p', {
            key: 'date-value',
            className: 'detail-value'
          }, date ? new Date(date).toLocaleDateString() : 'N/A')
        ]),
        React.createElement('div', { key: 'time', className: 'detail-item' }, [
          React.createElement('p', {
            key: 'time-label',
            className: 'detail-label'
          }, 'Ride Time'),
          React.createElement('p', {
            key: 'time-value',
            className: 'detail-value'
          }, time || 'N/A')
        ])
      ]),
      React.createElement('div', {
        key: 'request-time',
        className: 'request-time'
      }, [
        React.createElement('p', {
          key: 'request-label',
          className: 'detail-label'
        }, 'Requested At'),
        React.createElement('p', {
          key: 'request-value',
          className: 'detail-value'
        }, new Date(requestedTime).toLocaleString())
      ]),
      React.createElement('div', {
        key: 'fare',
        className: 'fare-section'
      }, [
        React.createElement('p', {
          key: 'fare-label',
          className: 'fare-label'
        }, 'Estimated Fare'),
        React.createElement('p', {
          key: 'fare-value',
          className: 'fare-value'
        }, `₹${estimatedFare}`)
      ]),

      femaleSecurity && React.createElement('div', {
        key: 'security-preference',
        className: 'bg-pink-50 p-3 rounded border border-pink-200 text-center'
      }, [
        React.createElement('div', {
          key: 'security-icon',
          className: 'text-2xl mb-1'
        }, '👮‍♀️'),
        React.createElement('p', {
          key: 'security-text',
          className: 'text-sm font-medium text-pink-800'
        }, 'Female Security Requested'),
        React.createElement('p', {
          key: 'security-note',
          className: 'text-xs text-pink-600'
        }, 'Student prefers female security guard')
      ]),

      // Driver Contact Information (when accepted)
      status === 'accepted' && driverName && React.createElement('div', {
        key: 'driver-contact',
        className: 'bg-green-50 p-4 rounded-lg border border-green-200'
      }, [
        React.createElement('div', {
          key: 'driver-header',
          className: 'flex items-center mb-3'
        }, [
          React.createElement('div', {
            key: 'driver-icon',
            className: 'w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3'
          }, [
            React.createElement('span', {
              key: 'driver-symbol',
              className: 'text-white text-sm'
            }, '🚗')
          ]),
          React.createElement('div', {
            key: 'driver-title'
          }, [
            React.createElement('h4', {
              key: 'driver-title-text',
              className: 'font-semibold text-green-800'
            }, 'Driver Contact'),
            React.createElement('p', {
              key: 'driver-subtitle',
              className: 'text-sm text-green-600'
            }, 'Your ride has been accepted!')
          ])
        ]),
        React.createElement('div', {
          key: 'driver-details',
          className: 'space-y-2'
        }, [
          driverPhone && React.createElement('div', {
            key: 'driver-phone',
            className: 'flex justify-between items-center'
          }, [
            React.createElement('span', {
              key: 'driver-phone-label',
              className: 'text-sm font-medium text-gray-600'
            }, 'Mobile:'),
            React.createElement('a', {
              key: 'driver-phone-link',
              href: `tel:${driverPhone}`,
              className: 'text-blue-600 hover:text-blue-800 font-semibold'
            }, driverPhone)
          ]),
          vehicleNumber && React.createElement('div', {
            key: 'vehicle-number',
            className: 'flex justify-between items-center'
          }, [
            React.createElement('span', {
              key: 'vehicle-number-label',
              className: 'text-sm font-medium text-gray-600'
            }, 'Vehicle:'),
            React.createElement('span', {
              key: 'vehicle-number-value',
              className: 'text-sm font-semibold text-gray-800'
            }, vehicleNumber)
          ]),
          licenseNumber && React.createElement('div', {
            key: 'license-number',
            className: 'flex justify-between items-center'
          }, [
            React.createElement('span', {
              key: 'license-number-label',
              className: 'text-sm font-medium text-gray-600'
            }, 'License:'),
            React.createElement('span', {
              key: 'license-number-value',
              className: 'text-sm text-gray-800'
            }, licenseNumber)
          ]),
          driverLocation && React.createElement('div', {
            key: 'driver-location',
            className: 'flex justify-between items-center'
          }, [
            React.createElement('span', {
              key: 'driver-location-label',
              className: 'text-sm font-medium text-gray-600'
            }, 'Location:'),
            React.createElement('span', {
              key: 'driver-location-value',
              className: 'text-sm text-gray-800'
            }, `${driverLocation.lat.toFixed(4)}, ${driverLocation.lng.toFixed(4)}`)
          ]),
          React.createElement('div', {
            key: 'driver-status',
            className: 'flex justify-between items-center'
          }, [
            React.createElement('span', {
              key: 'driver-status-label',
              className: 'text-sm font-medium text-gray-600'
            }, 'Status:'),
            React.createElement('span', {
              key: 'driver-status-value',
              className: 'px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-semibold'
            }, 'On the way')
          ]),
          acceptedAt && React.createElement('div', {
            key: 'accepted-time',
            className: 'flex justify-between items-center'
          }, [
            React.createElement('span', {
              key: 'accepted-time-label',
              className: 'text-sm font-medium text-gray-600'
            }, 'Accepted At:'),
            React.createElement('span', {
              key: 'accepted-time-value',
              className: 'text-sm text-gray-800'
            }, new Date(acceptedAt).toLocaleString())
          ])
        ])
      ])
    ]),
      React.createElement('div', {
        key: 'actions',
        className: 'actions-section'
      }, [
        status === 'pending' && React.createElement('button', {
          key: 'accept',
          onClick: () => onAccept(id),
          className: 'action-button accept-button'
        }, [
          React.createElement('span', {
            key: 'accept-icon',
            className: 'button-icon'
          }, '✅'),
          'Accept'
        ]),
        status === 'pending' && React.createElement('button', {
          key: 'reject',
          onClick: () => onReject(id),
          className: 'action-button reject-button'
        }, [
          React.createElement('span', {
            key: 'reject-icon',
            className: 'button-icon'
          }, '❌'),
          'Reject'
        ]),
        status === 'accepted' && React.createElement('button', {
          key: 'call-driver',
          onClick: () => window.open(`tel:${driverPhone}`, '_self'),
          className: 'action-button call-button'
        }, [
          React.createElement('span', {
            key: 'call-icon',
            className: 'button-icon'
          }, '📞'),
          'Call Driver'
        ]),
        status === 'accepted' && React.createElement('button', {
          key: 'track-ride',
          onClick: () => alert('Track ride feature coming soon!'),
          className: 'action-button track-button'
        }, [
          React.createElement('span', {
            key: 'track-icon',
            className: 'button-icon'
          }, '📍'),
          'Track Ride'
        ]),
        (status === 'accepted' || status === 'pending') && React.createElement('button', {
          key: 'cancel',
          onClick: () => onCancel(id),
          className: 'action-button cancel-button'
        }, [
          React.createElement('span', {
            key: 'cancel-icon',
            className: 'button-icon'
          }, '🚫'),
          'Cancel'
        ])
      ].filter(Boolean))
  ]);
};

export default BookingCard;