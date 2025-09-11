import React from 'react';

const DriverCard = ({ driver, onCall, onTrack }) => {
  const {
    driverId,
    driverName,
    driverPhone,
    vehicleNumber,
    licenseNumber,
    driverLocation,
    acceptedAt,
    estimatedArrival
  } = driver;

  return React.createElement('div', {
    className: 'driver-card'
  }, [
    // Header with driver photo placeholder and name
    React.createElement('div', {
      key: 'driver-header',
      className: 'driver-header'
    }, [
      React.createElement('div', {
        key: 'driver-photo',
        className: 'driver-photo'
      }, [
        React.createElement('div', {
          key: 'photo-placeholder',
          className: 'photo-placeholder'
        }, [
          React.createElement('span', {
            key: 'driver-initial',
            className: 'driver-initial'
          }, driverName ? driverName.charAt(0).toUpperCase() : 'D')
        ])
      ]),
      React.createElement('div', {
        key: 'driver-info',
        className: 'driver-info'
      }, [
        React.createElement('h3', {
          key: 'driver-name',
          className: 'driver-name'
        }, driverName || 'Driver'),
        React.createElement('p', {
          key: 'driver-phone',
          className: 'driver-phone-main'
        }, [
          React.createElement('span', {
            key: 'phone-icon',
            className: 'phone-icon'
          }, '📞'),
          React.createElement('a', {
            key: 'phone-link',
            href: `tel:${driverPhone}`,
            className: 'phone-link'
          }, driverPhone || 'Phone not available')
        ])
      ])
    ]),

    // Vehicle Information
    React.createElement('div', {
      key: 'vehicle-section',
      className: 'vehicle-section'
    }, [
      React.createElement('div', {
        key: 'vehicle-icon',
        className: 'vehicle-icon'
      }, '🚗'),
      React.createElement('div', {
        key: 'vehicle-details',
        className: 'vehicle-details'
      }, [
        React.createElement('p', {
          key: 'vehicle-number',
          className: 'vehicle-number'
        }, vehicleNumber || 'Vehicle Number Not Available'),
        React.createElement('p', {
          key: 'vehicle-model',
          className: 'vehicle-model'
        }, 'Sedan • White')
      ])
    ]),

    // Driver Contact and Status
    React.createElement('div', {
      key: 'contact-section',
      className: 'contact-section'
    }, [
      React.createElement('div', {
        key: 'status-info',
        className: 'status-info'
      }, [
        React.createElement('div', {
          key: 'status-indicator',
          className: 'status-indicator'
        }, [
          React.createElement('div', {
            key: 'status-dot',
            className: 'status-dot'
          }),
          React.createElement('span', {
            key: 'status-text',
            className: 'status-text'
          }, 'Driver is on the way')
        ]),
        estimatedArrival && React.createElement('p', {
          key: 'eta',
          className: 'eta'
        }, `ETA: ${estimatedArrival} minutes`)
      ]),
      React.createElement('div', {
        key: 'contact-buttons',
        className: 'contact-buttons'
      }, [
        React.createElement('button', {
          key: 'call-button',
          onClick: () => onCall(driverPhone),
          className: 'contact-btn call-btn'
        }, [
          React.createElement('span', {
            key: 'call-icon',
            className: 'btn-icon'
          }, '📞'),
          'Call'
        ]),
        React.createElement('button', {
          key: 'track-button',
          onClick: () => onTrack(driverId),
          className: 'contact-btn track-btn'
        }, [
          React.createElement('span', {
            key: 'track-icon',
            className: 'btn-icon'
          }, '📍'),
          'Track'
        ])
      ])
    ]),

    // Additional Driver Details
    React.createElement('div', {
      key: 'driver-details',
      className: 'driver-details'
    }, [
      React.createElement('div', {
        key: 'detail-row',
        className: 'detail-row'
      }, [
        React.createElement('span', {
          key: 'license-label',
          className: 'detail-label'
        }, 'License:'),
        React.createElement('span', {
          key: 'license-value',
          className: 'detail-value'
        }, licenseNumber || 'N/A')
      ]),
      acceptedAt && React.createElement('div', {
        key: 'accepted-row',
        className: 'detail-row'
      }, [
        React.createElement('span', {
          key: 'accepted-label',
          className: 'detail-label'
        }, 'Accepted:'),
        React.createElement('span', {
          key: 'accepted-value',
          className: 'detail-value'
        }, new Date(acceptedAt).toLocaleTimeString())
      ])
    ])
  ]);
};

export default DriverCard;
