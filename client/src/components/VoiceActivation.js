import React, { useEffect, useState } from 'react';
import { 
  Snackbar, 
  Alert, 
  IconButton,
  Typography,
  Box
} from '@mui/material';
import { Mic, MicOff } from '@mui/icons-material';

const VoiceActivation = ({ onEmergency }) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'info' });
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      const recognitionInstance = new SpeechRecognition();
      
      // Configure speech recognition
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';
      
      // Handle speech recognition results
      recognitionInstance.onresult = (event) => {
        const lastResult = event.results[event.results.length - 1];
        const transcript = lastResult[0].transcript.toLowerCase().trim();
        
        console.log('Voice command detected:', transcript);
        
        // Check for emergency keywords
        if (isEmergencyCommand(transcript)) {
          handleVoiceEmergency(transcript);
        }
      };
      
      // Handle errors
      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        
        let errorMessage = 'Voice recognition error';
        switch (event.error) {
          case 'network':
            errorMessage = 'Network error in voice recognition';
            break;
          case 'not-allowed':
            errorMessage = 'Microphone access denied';
            break;
          case 'no-speech':
            errorMessage = 'No speech detected';
            break;
          default:
            errorMessage = `Voice recognition error: ${event.error}`;
        }
        
        showNotification(errorMessage, 'error');
        setIsListening(false);
      };
      
      // Handle recognition end
      recognitionInstance.onend = () => {
        if (isListening) {
          // Restart recognition if it was supposed to be listening
          try {
            recognitionInstance.start();
          } catch (error) {
            console.error('Error restarting recognition:', error);
            setIsListening(false);
          }
        }
      };
      
      setRecognition(recognitionInstance);
    } else {
      console.warn('Speech recognition not supported in this browser');
    }

    // Cleanup on unmount
    return () => {
      if (recognition) {
        recognition.stop();
      }
    };
  }, []);

  const isEmergencyCommand = (transcript) => {
    const emergencyKeywords = [
      'help me',
      'emergency',
      'sos',
      'call police',
      'call 911',
      'i need help',
      'danger',
      'unsafe',
      'scared',
      'follow me',
      'being followed',
      'harassment',
      'attack',
      'help please',
      'call for help'
    ];
    
    return emergencyKeywords.some(keyword => transcript.includes(keyword));
  };

  const handleVoiceEmergency = (transcript) => {
    let emergencyType = 'general';
    let message = 'Voice-activated emergency alert!';
    
    // Determine emergency type based on transcript
    if (transcript.includes('police') || transcript.includes('911')) {
      emergencyType = 'police';
      message = 'Police assistance requested via voice command!';
    } else if (transcript.includes('medical') || transcript.includes('hospital')) {
      emergencyType = 'medical';
      message = 'Medical emergency reported via voice command!';
    } else if (transcript.includes('follow') || transcript.includes('harassment')) {
      emergencyType = 'harassment';
      message = 'Harassment alert activated via voice command!';
    }
    
    // Show confirmation
    showNotification(`Emergency alert activated: "${transcript}"`, 'warning');
    
    // Trigger emergency after a short delay
    setTimeout(() => {
      onEmergency(emergencyType, message);
    }, 1000);
  };

  const toggleListening = () => {
    if (!recognition) return;
    
    if (isListening) {
      recognition.stop();
      setIsListening(false);
      showNotification('Voice activation stopped', 'info');
    } else {
      try {
        recognition.start();
        setIsListening(true);
        showNotification('Voice activation started - say "help me" or "emergency"', 'success');
      } catch (error) {
        console.error('Error starting recognition:', error);
        showNotification('Could not start voice recognition', 'error');
      }
    }
  };

  const showNotification = (message, severity = 'info') => {
    setNotification({ open: true, message, severity });
  };

  const closeNotification = () => {
    setNotification({ ...notification, open: false });
  };

  // Auto-start voice activation (optional)
  useEffect(() => {
    // Uncomment the following lines to auto-start voice activation
    // if (isSupported && recognition) {
    //   setTimeout(() => {
    //     toggleListening();
    //   }, 2000);
    // }
  }, [isSupported, recognition]);

  if (!isSupported) {
    return null; // Don't render anything if not supported
  }

  return (
    <>
      {/* Voice activation indicator */}
      {isListening && (
        <Box
          sx={{
            position: 'fixed',
            top: 80,
            right: 16,
            backgroundColor: 'rgba(76, 175, 80, 0.9)',
            color: 'white',
            padding: '8px 16px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            zIndex: 1000,
            animation: 'pulse 2s infinite'
          }}
        >
          <Mic sx={{ mr: 1, fontSize: '1rem' }} />
          <Typography variant="caption">
            Listening for voice commands...
          </Typography>
        </Box>
      )}

      {/* Voice activation toggle button (optional - can be hidden) */}
      <IconButton
        onClick={toggleListening}
        sx={{
          position: 'fixed',
          bottom: 100,
          right: 24,
          backgroundColor: isListening ? '#4caf50' : '#9e9e9e',
          color: 'white',
          '&:hover': {
            backgroundColor: isListening ? '#388e3c' : '#757575',
          },
          display: 'none' // Hidden by default - can be shown for testing
        }}
      >
        {isListening ? <Mic /> : <MicOff />}
      </IconButton>

      {/* Notifications */}
      <Snackbar
        open={notification.open}
        autoHideDuration={4000}
        onClose={closeNotification}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert 
          onClose={closeNotification} 
          severity={notification.severity}
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default VoiceActivation;