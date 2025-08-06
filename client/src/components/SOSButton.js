import React, { useState, useRef } from 'react';
import {
  Fab,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress
} from '@mui/material';
import {
  Emergency,
  LocalPolice,
  LocalHospital,
  Phone,
  Warning,
  Close
} from '@mui/icons-material';

const SOSButton = ({ onEmergency }) => {
  const [open, setOpen] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [selectedType, setSelectedType] = useState(null);
  const [isActivating, setIsActivating] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const countdownRef = useRef(null);

  const emergencyTypes = [
    {
      icon: <Emergency />,
      name: 'General Emergency',
      type: 'general',
      color: '#f44336',
      message: 'General emergency alert sent!'
    },
    {
      icon: <LocalPolice />,
      name: 'Police Help',
      type: 'police',
      color: '#2196f3',
      message: 'Police assistance requested!'
    },
    {
      icon: <LocalHospital />,
      name: 'Medical Emergency',
      type: 'medical',
      color: '#4caf50',
      message: 'Medical emergency alert sent!'
    },
    {
      icon: <Warning />,
      name: 'Harassment Alert',
      type: 'harassment',
      color: '#ff9800',
      message: 'Harassment alert activated!'
    },
    {
      icon: <Phone />,
      name: 'Fake Call',
      type: 'fake-call',
      color: '#9c27b0',
      message: 'Fake call initiated!'
    }
  ];

  const handleEmergencySelect = (type) => {
    setSelectedType(type);
    setOpen(false);
    setConfirmDialog(true);
  };

  const startCountdown = () => {
    setIsActivating(true);
    setCountdown(5);
    
    countdownRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownRef.current);
          activateEmergency();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const activateEmergency = () => {
    if (selectedType) {
      if (selectedType.type === 'fake-call') {
        initiateFakeCall();
      } else {
        onEmergency(selectedType.type, selectedType.message);
      }
    }
    
    setIsActivating(false);
    setConfirmDialog(false);
    setSelectedType(null);
  };

  const initiateFakeCall = () => {
    // Simulate incoming call interface
    const fakeCallWindow = window.open(
      '',
      'fakeCall',
      'width=300,height=500,scrollbars=no,resizable=no'
    );
    
    if (fakeCallWindow) {
      fakeCallWindow.document.write(`
        <html>
          <head>
            <title>Incoming Call</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                background: linear-gradient(135deg, #2c3e50, #3498db);
                color: white;
                font-family: Arial, sans-serif;
                text-align: center;
              }
              .caller-info {
                margin-top: 50px;
              }
              .caller-name {
                font-size: 24px;
                margin-bottom: 10px;
              }
              .caller-number {
                font-size: 16px;
                opacity: 0.8;
              }
              .call-actions {
                position: fixed;
                bottom: 50px;
                left: 50%;
                transform: translateX(-50%);
              }
              .call-button {
                width: 60px;
                height: 60px;
                border-radius: 50%;
                border: none;
                margin: 0 20px;
                font-size: 24px;
                cursor: pointer;
              }
              .accept {
                background: #2ecc71;
                color: white;
              }
              .decline {
                background: #e74c3c;
                color: white;
              }
            </style>
          </head>
          <body>
            <div class="caller-info">
              <div class="caller-name">Mom ❤️</div>
              <div class="caller-number">+1 (555) 123-4567</div>
            </div>
            <div class="call-actions">
              <button class="call-button accept" onclick="window.close()">📞</button>
              <button class="call-button decline" onclick="window.close()">📵</button>
            </div>
            <script>
              setTimeout(() => window.close(), 30000); // Auto close after 30 seconds
            </script>
          </body>
        </html>
      `);
    }
  };

  const cancelEmergency = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
    setIsActivating(false);
    setConfirmDialog(false);
    setSelectedType(null);
    setCountdown(5);
  };

  return (
    <>
      <SpeedDial
        ariaLabel="Emergency SOS"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          '& .MuiFab-primary': {
            background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)',
            },
            animation: 'pulse 2s infinite',
            boxShadow: '0 4px 20px rgba(244, 67, 54, 0.4)'
          }
        }}
        icon={<SpeedDialIcon icon={<Emergency />} />}
        onClose={() => setOpen(false)}
        onOpen={() => setOpen(true)}
        open={open}
        direction="up"
      >
        {emergencyTypes.map((action) => (
          <SpeedDialAction
            key={action.type}
            icon={action.icon}
            tooltipTitle={action.name}
            onClick={() => handleEmergencySelect(action)}
            sx={{
              '& .MuiFab-primary': {
                backgroundColor: action.color,
                '&:hover': {
                  backgroundColor: action.color,
                  filter: 'brightness(0.9)'
                }
              }
            }}
          />
        ))}
      </SpeedDial>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmDialog}
        onClose={cancelEmergency}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            background: 'linear-gradient(135deg, #fff 0%, #f8f9fa 100%)'
          }
        }}
      >
        <DialogTitle sx={{ textAlign: 'center', pb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {selectedType?.icon}
            <Typography variant="h6" sx={{ ml: 1, color: selectedType?.color }}>
              {selectedType?.name}
            </Typography>
          </Box>
        </DialogTitle>
        
        <DialogContent sx={{ textAlign: 'center', py: 3 }}>
          {isActivating ? (
            <Box>
              <Box sx={{ position: 'relative', display: 'inline-flex', mb: 2 }}>
                <CircularProgress
                  variant="determinate"
                  value={(6 - countdown) * 20}
                  size={80}
                  thickness={4}
                  sx={{ color: selectedType?.color }}
                />
                <Box
                  sx={{
                    top: 0,
                    left: 0,
                    bottom: 0,
                    right: 0,
                    position: 'absolute',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="h4" component="div" color="text.secondary">
                    {countdown}
                  </Typography>
                </Box>
              </Box>
              <Typography variant="body1" color="text.secondary">
                Activating emergency alert in {countdown} seconds...
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Press Cancel to stop
              </Typography>
            </Box>
          ) : (
            <Box>
              <Typography variant="body1" gutterBottom>
                Are you sure you want to activate this emergency alert?
              </Typography>
              <Typography variant="body2" color="text.secondary">
                This will notify your emergency contacts and relevant authorities.
              </Typography>
            </Box>
          )}
        </DialogContent>
        
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            onClick={cancelEmergency}
            variant="outlined"
            startIcon={<Close />}
            sx={{ mr: 2 }}
          >
            Cancel
          </Button>
          {!isActivating && (
            <Button
              onClick={startCountdown}
              variant="contained"
              sx={{
                background: selectedType?.color,
                '&:hover': {
                  background: selectedType?.color,
                  filter: 'brightness(0.9)'
                }
              }}
              startIcon={selectedType?.icon}
            >
              Activate Alert
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default SOSButton;