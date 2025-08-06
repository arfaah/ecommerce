import React, { useEffect, useState } from 'react';
import { 
  watchUserLocation, 
  stopWatchingLocation, 
  isLocationSafe,
  getNearbyEmergencyServices 
} from '../services/locationService';

const LocationTracker = ({ socket, location, setLocation }) => {
  const [watchId, setWatchId] = useState(null);
  const [locationSafety, setLocationSafety] = useState(null);
  const [nearbyServices, setNearbyServices] = useState([]);
  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    // Start location tracking when component mounts
    startTracking();

    return () => {
      // Stop tracking when component unmounts
      stopTracking();
    };
  }, []);

  useEffect(() => {
    // Update safety and nearby services when location changes
    if (location) {
      updateLocationSafety();
      updateNearbyServices();
      
      // Send location update to server
      if (socket) {
        socket.emit('location-update', location);
      }
    }
  }, [location, socket]);

  const startTracking = () => {
    if (!isTracking) {
      const id = watchUserLocation(
        (newLocation) => {
          setLocation(newLocation);
        },
        (error) => {
          console.error('Location tracking error:', error);
          // Try to get location once more if watching fails
          setTimeout(() => {
            navigator.geolocation?.getCurrentPosition(
              (position) => {
                const coords = {
                  latitude: position.coords.latitude,
                  longitude: position.coords.longitude,
                  accuracy: position.coords.accuracy,
                  timestamp: new Date().toISOString()
                };
                setLocation(coords);
              },
              (err) => console.error('Fallback location error:', err)
            );
          }, 5000);
        }
      );
      
      if (id !== null) {
        setWatchId(id);
        setIsTracking(true);
      }
    }
  };

  const stopTracking = () => {
    if (watchId !== null) {
      stopWatchingLocation(watchId);
      setWatchId(null);
      setIsTracking(false);
    }
  };

  const updateLocationSafety = () => {
    if (location) {
      const safety = isLocationSafe(location.latitude, location.longitude);
      setLocationSafety(safety);
      
      // If location is unsafe, consider sending a subtle alert
      if (!safety.isSafe && safety.safetyScore < 4.0) {
        console.warn('User is in a potentially unsafe area');
        // You could trigger a background alert to trusted contacts here
      }
    }
  };

  const updateNearbyServices = async () => {
    if (location) {
      try {
        const services = await getNearbyEmergencyServices(
          location.latitude, 
          location.longitude
        );
        setNearbyServices(services);
      } catch (error) {
        console.error('Error fetching nearby services:', error);
      }
    }
  };

  // This component doesn't render anything visible
  // It works in the background to track location
  return null;
};

export default LocationTracker;