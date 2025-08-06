// Location Service for GPS tracking and location-based features

export const getUserLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 60000 // 1 minute
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const coords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          timestamp: new Date().toISOString()
        };
        resolve(coords);
      },
      (error) => {
        let errorMessage = 'Unknown location error';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Location access denied by user';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Location information unavailable';
            break;
          case error.TIMEOUT:
            errorMessage = 'Location request timeout';
            break;
          default:
            errorMessage = 'An unknown error occurred';
            break;
        }
        
        reject(new Error(errorMessage));
      },
      options
    );
  });
};

export const watchUserLocation = (callback, errorCallback) => {
  if (!navigator.geolocation) {
    errorCallback(new Error('Geolocation is not supported by this browser'));
    return null;
  }

  const options = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 30000 // 30 seconds
  };

  const watchId = navigator.geolocation.watchPosition(
    (position) => {
      const coords = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        accuracy: position.coords.accuracy,
        timestamp: new Date().toISOString()
      };
      callback(coords);
    },
    errorCallback,
    options
  );

  return watchId;
};

export const stopWatchingLocation = (watchId) => {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
  }
};

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Radius of the Earth in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c; // Distance in kilometers
  return distance;
};

export const formatLocation = (latitude, longitude) => {
  return `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
};

export const getLocationName = async (latitude, longitude) => {
  try {
    // Using a reverse geocoding service (you can replace with your preferred service)
    const response = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
    );
    
    if (!response.ok) {
      throw new Error('Geocoding service unavailable');
    }
    
    const data = await response.json();
    return {
      address: data.locality || data.city || 'Unknown location',
      fullAddress: data.display_name || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
    };
  } catch (error) {
    console.error('Error getting location name:', error);
    return {
      address: 'Unknown location',
      fullAddress: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
    };
  }
};

export const isLocationSafe = (latitude, longitude) => {
  // This is a mock function. In a real app, you would check against:
  // - Crime statistics database
  // - Safe zones database
  // - Time of day
  // - Historical incident data
  
  // Mock safe zones (you would get this from your backend)
  const safeZones = [
    { lat: 40.7589, lng: -73.9851, radius: 2, name: 'Times Square Area' },
    { lat: 40.7614, lng: -73.9776, radius: 1.5, name: 'Grand Central Area' },
    { lat: 40.7505, lng: -73.9934, radius: 1, name: 'Herald Square Area' }
  ];
  
  for (let zone of safeZones) {
    const distance = calculateDistance(latitude, longitude, zone.lat, zone.lng);
    if (distance <= zone.radius) {
      return {
        isSafe: true,
        zone: zone.name,
        safetyScore: 8.5 + Math.random() * 1.5 // Mock safety score
      };
    }
  }
  
  // Default safety assessment based on time of day
  const hour = new Date().getHours();
  const isDayTime = hour >= 6 && hour <= 20;
  
  return {
    isSafe: isDayTime,
    zone: 'Unknown area',
    safetyScore: isDayTime ? 6.0 + Math.random() * 2 : 3.0 + Math.random() * 2
  };
};

export const getNearbyEmergencyServices = async (latitude, longitude) => {
  // Mock data - in a real app, you would query a database or API
  return [
    {
      id: 1,
      type: 'Police Station',
      name: 'Central Police Station',
      distance: 0.8,
      phone: '911',
      address: '123 Main St',
      isOpen24h: true
    },
    {
      id: 2,
      type: 'Hospital',
      name: 'City General Hospital',
      distance: 1.2,
      phone: '911',
      address: '456 Health Ave',
      isOpen24h: true
    },
    {
      id: 3,
      type: 'Fire Station',
      name: 'Fire Department Station 1',
      distance: 0.6,
      phone: '911',
      address: '789 Safety Blvd',
      isOpen24h: true
    }
  ];
};