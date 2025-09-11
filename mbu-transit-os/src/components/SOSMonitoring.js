import React, { useState, useEffect } from 'react';

const SOSMonitoring = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('active');

  // Fetch SOS alerts
  const fetchAlerts = async () => {
    try {
      const response = await fetch(`http://localhost:3001/api/sos/alerts?status=${filter}`);
      const data = await response.json();
      if (data.success) {
        setAlerts(data.alerts);
      }
    } catch (error) {
      console.error('Error fetching alerts:', error);
    } finally {
      setLoading(false);
    }
  };

  // Update alert status
  const updateAlertStatus = async (alertId, status) => {
    try {
      const response = await fetch(`http://localhost:3001/api/sos/alerts/${alertId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();
      if (data.success) {
        fetchAlerts(); // Refresh the list
      }
    } catch (error) {
      console.error('Error updating alert status:', error);
    }
  };

  // Call emergency number
  const callEmergency = (phoneNumber) => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800 border-red-200';
      case 'responded': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'resolved': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Fetch alerts on component mount and when filter changes
  useEffect(() => {
    fetchAlerts();
  }, [filter]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(fetchAlerts, 30000);
    return () => clearInterval(interval);
  }, [filter]);

  if (loading) {
    return React.createElement('div', {
      className: 'flex items-center justify-center p-8'
    }, [
      React.createElement('div', {
        key: 'loading',
        className: 'animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600'
      })
    ]);
  }

  return React.createElement('div', {
    className: 'space-y-6'
  }, [
    // Header
    React.createElement('div', {
      key: 'header',
      className: 'bg-white rounded-2xl shadow-xl p-6 border border-red-200'
    }, [
      React.createElement('div', {
        key: 'header-content',
        className: 'flex items-center justify-between'
      }, [
        React.createElement('div', {
          key: 'title-section',
          className: 'flex items-center'
        }, [
          React.createElement('div', {
            key: 'icon',
            className: 'w-10 h-10 bg-red-500 rounded-full flex items-center justify-center mr-3'
          }, [
            React.createElement('span', {
              key: 'sos-icon',
              className: 'text-white text-lg'
            }, '🚨')
          ]),
          React.createElement('div', {
            key: 'title-text'
          }, [
            React.createElement('h2', {
              key: 'title',
              className: 'text-2xl font-bold text-gray-800'
            }, 'SOS Alert Monitoring'),
            React.createElement('p', {
              key: 'subtitle',
              className: 'text-gray-600'
            }, 'Monitor and manage emergency alerts')
          ])
        ]),
        React.createElement('button', {
          key: 'refresh-btn',
          onClick: fetchAlerts,
          className: 'bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors'
        }, [
          React.createElement('span', {
            key: 'refresh-icon',
            className: 'mr-2'
          }, '🔄'),
          'Refresh'
        ])
      ])
    ]),

    // Filter Tabs
    React.createElement('div', {
      key: 'filter-tabs',
      className: 'bg-white rounded-2xl shadow-xl p-6 border border-gray-200'
    }, [
      React.createElement('div', {
        key: 'filter-content',
        className: 'flex space-x-4'
      }, [
        React.createElement('button', {
          key: 'active-filter',
          onClick: () => setFilter('active'),
          className: `px-4 py-2 rounded-lg font-semibold transition-colors ${
            filter === 'active' 
              ? 'bg-red-500 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`
        }, 'Active Alerts'),
        React.createElement('button', {
          key: 'responded-filter',
          onClick: () => setFilter('responded'),
          className: `px-4 py-2 rounded-lg font-semibold transition-colors ${
            filter === 'responded' 
              ? 'bg-yellow-500 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`
        }, 'Responded'),
        React.createElement('button', {
          key: 'resolved-filter',
          onClick: () => setFilter('resolved'),
          className: `px-4 py-2 rounded-lg font-semibold transition-colors ${
            filter === 'resolved' 
              ? 'bg-green-500 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`
        }, 'Resolved'),
        React.createElement('button', {
          key: 'all-filter',
          onClick: () => setFilter('all'),
          className: `px-4 py-2 rounded-lg font-semibold transition-colors ${
            filter === 'all' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`
        }, 'All Alerts')
      ])
    ]),

    // Alerts List
    React.createElement('div', {
      key: 'alerts-list',
      className: 'space-y-4'
    }, alerts.length === 0 ? 
      React.createElement('div', {
        key: 'no-alerts',
        className: 'bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-200'
      }, [
        React.createElement('div', {
          key: 'no-alerts-icon',
          className: 'text-6xl mb-4'
        }, '✅'),
        React.createElement('h3', {
          key: 'no-alerts-title',
          className: 'text-xl font-semibold text-gray-600 mb-2'
        }, 'No alerts found'),
        React.createElement('p', {
          key: 'no-alerts-desc',
          className: 'text-gray-500'
        }, `No ${filter === 'all' ? '' : filter + ' '}alerts at the moment`)
      ]) :
      alerts.map(alert => 
        React.createElement('div', {
          key: alert.id,
          className: 'bg-white rounded-2xl shadow-xl p-6 border border-gray-200 hover:shadow-2xl transition-all duration-300'
        }, [
          React.createElement('div', {
            key: 'alert-header',
            className: 'flex items-start justify-between mb-4'
          }, [
            React.createElement('div', {
              key: 'alert-info'
            }, [
              React.createElement('div', {
                key: 'alert-user',
                className: 'font-bold text-lg text-gray-800 mb-1'
              }, alert.userName),
              React.createElement('div', {
                key: 'alert-time',
                className: 'text-sm text-gray-500'
              }, `Alerted at: ${formatTime(alert.createdAt)}`),
              React.createElement('div', {
                key: 'alert-location',
                className: 'text-sm text-gray-600 mt-1'
              }, `Location: ${alert.location.lat.toFixed(6)}, ${alert.location.lng.toFixed(6)}`)
            ]),
            React.createElement('div', {
              key: 'alert-status',
              className: `px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(alert.status)}`
            }, alert.status.toUpperCase())
          ]),

          alert.message && React.createElement('div', {
            key: 'alert-message',
            className: 'bg-gray-50 p-4 rounded-lg mb-4'
          }, [
            React.createElement('div', {
              key: 'message-label',
              className: 'text-sm font-semibold text-gray-600 mb-1'
            }, 'Message:'),
            React.createElement('div', {
              key: 'message-text',
              className: 'text-gray-800'
            }, alert.message)
          ]),

          alert.nearestStation && React.createElement('div', {
            key: 'police-info',
            className: 'bg-blue-50 p-4 rounded-lg mb-4'
          }, [
            React.createElement('div', {
              key: 'police-label',
              className: 'text-sm font-semibold text-blue-600 mb-2'
            }, 'Nearest Police Station:'),
            React.createElement('div', {
              key: 'police-details',
              className: 'text-blue-800'
            }, [
              React.createElement('div', {
                key: 'police-name',
                className: 'font-semibold'
              }, alert.nearestStation.name),
              React.createElement('div', {
                key: 'police-distance',
                className: 'text-sm'
              }, `${alert.nearestStation.distance} km away`)
            ])
          ]),

          React.createElement('div', {
            key: 'alert-actions',
            className: 'flex space-x-3'
          }, [
            alert.status === 'active' && React.createElement('button', {
              key: 'respond-btn',
              onClick: () => updateAlertStatus(alert.id, 'responded'),
              className: 'bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors'
            }, [
              React.createElement('span', {
                key: 'respond-icon',
                className: 'mr-2'
              }, '👮'),
              'Mark Responded'
            ]),
            alert.status === 'responded' && React.createElement('button', {
              key: 'resolve-btn',
              onClick: () => updateAlertStatus(alert.id, 'resolved'),
              className: 'bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors'
            }, [
              React.createElement('span', {
                key: 'resolve-icon',
                className: 'mr-2'
              }, '✅'),
              'Mark Resolved'
            ]),
            alert.nearestStation && React.createElement('button', {
              key: 'call-police-btn',
              onClick: () => callEmergency(alert.nearestStation.phone),
              className: 'bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors'
            }, [
              React.createElement('span', {
                key: 'call-icon',
                className: 'mr-2'
              }, '📞'),
              'Call Police'
            ])
          ])
        ])
      )
    )]);
};

export default SOSMonitoring;
