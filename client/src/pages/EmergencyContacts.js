import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Avatar,
  IconButton,
  Box,
  Fab,
  Alert,
  Chip,
  Grid
} from '@mui/material';
import {
  Add,
  Person,
  Phone,
  Email,
  Edit,
  Delete,
  ContactPhone,
  Family,
  Work,
  Security
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const EmergencyContacts = ({ user, setUser }) => {
  const [contacts, setContacts] = useState([
    {
      id: 1,
      name: 'Mom',
      phone: '+1 (555) 123-4567',
      email: 'mom@example.com',
      relationship: 'Family',
      priority: 1,
      avatar: '👩‍💼'
    },
    {
      id: 2,
      name: 'John Smith',
      phone: '+1 (555) 987-6543',
      email: 'john@example.com',
      relationship: 'Friend',
      priority: 2,
      avatar: '👨‍💼'
    },
    {
      id: 3,
      name: 'Emergency Hotline',
      phone: '911',
      email: '',
      relationship: 'Emergency Service',
      priority: 3,
      avatar: '🚨'
    }
  ]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    relationship: 'Friend'
  });
  const [alert, setAlert] = useState({ show: false, message: '', severity: 'success' });

  const relationshipTypes = ['Family', 'Friend', 'Colleague', 'Neighbor', 'Emergency Service', 'Other'];
  const relationshipIcons = {
    'Family': '👨‍👩‍👧‍👦',
    'Friend': '👥',
    'Colleague': '💼',
    'Neighbor': '🏠',
    'Emergency Service': '🚨',
    'Other': '👤'
  };

  const handleOpenDialog = (contact = null) => {
    if (contact) {
      setEditingContact(contact);
      setFormData({
        name: contact.name,
        phone: contact.phone,
        email: contact.email,
        relationship: contact.relationship
      });
    } else {
      setEditingContact(null);
      setFormData({
        name: '',
        phone: '',
        email: '',
        relationship: 'Friend'
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingContact(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      relationship: 'Friend'
    });
  };

  const handleSaveContact = () => {
    if (!formData.name || !formData.phone) {
      showAlert('Please fill in required fields (Name and Phone)', 'error');
      return;
    }

    if (editingContact) {
      // Update existing contact
      setContacts(prev => prev.map(contact =>
        contact.id === editingContact.id
          ? {
              ...contact,
              ...formData,
              avatar: relationshipIcons[formData.relationship] || '👤'
            }
          : contact
      ));
      showAlert('Contact updated successfully!', 'success');
    } else {
      // Add new contact
      const newContact = {
        id: Date.now(),
        ...formData,
        priority: contacts.length + 1,
        avatar: relationshipIcons[formData.relationship] || '👤'
      };
      setContacts(prev => [...prev, newContact]);
      showAlert('Contact added successfully!', 'success');
    }

    handleCloseDialog();
  };

  const handleDeleteContact = (contactId) => {
    setContacts(prev => prev.filter(contact => contact.id !== contactId));
    showAlert('Contact deleted successfully!', 'success');
  };

  const handleTestContact = (contact) => {
    // In a real app, this would send a test message
    showAlert(`Test message sent to ${contact.name}!`, 'info');
  };

  const showAlert = (message, severity) => {
    setAlert({ show: true, message, severity });
    setTimeout(() => setAlert({ show: false, message: '', severity: 'success' }), 3000);
  };

  const getPriorityColor = (priority) => {
    if (priority === 1) return '#f44336';
    if (priority === 2) return '#ff9800';
    return '#4caf50';
  };

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <ContactPhone sx={{ fontSize: 48, color: '#e91e63', mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Emergency Contacts
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Manage your trusted contacts who will be notified in case of emergencies
          </Typography>
          
          {/* Stats */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            <Grid item xs={4}>
              <Card sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h3" color="primary" fontWeight="bold">
                  {contacts.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Contacts
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={4}>
              <Card sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h3" color="success.main" fontWeight="bold">
                  {contacts.filter(c => c.relationship === 'Family').length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Family Members
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={4}>
              <Card sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h3" color="warning.main" fontWeight="bold">
                  {contacts.filter(c => c.relationship === 'Emergency Service').length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Emergency Services
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Contacts List */}
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
              <Typography variant="h6">Your Emergency Contacts</Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => handleOpenDialog()}
                sx={{ 
                  background: 'linear-gradient(135deg, #e91e63 0%, #ad1457 100%)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #ad1457 0%, #880e4f 100%)'
                  }
                }}
              >
                Add Contact
              </Button>
            </Box>

            {contacts.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 6 }}>
                <ContactPhone sx={{ fontSize: 64, color: '#e0e0e0', mb: 2 }} />
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  No emergency contacts yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Add trusted contacts who can help you in emergencies
                </Typography>
                <Button
                  variant="contained"
                  startIcon={<Add />}
                  onClick={() => handleOpenDialog()}
                >
                  Add Your First Contact
                </Button>
              </Box>
            ) : (
              <List>
                {contacts.map((contact, index) => (
                  <motion.div
                    key={contact.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <ListItem
                      divider={index < contacts.length - 1}
                      sx={{
                        borderRadius: 2,
                        mb: 1,
                        '&:hover': {
                          backgroundColor: 'rgba(233, 30, 99, 0.05)'
                        }
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: getPriorityColor(contact.priority) }}>
                          {contact.avatar}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="subtitle1" fontWeight="medium">
                              {contact.name}
                            </Typography>
                            <Chip
                              label={contact.relationship}
                              size="small"
                              variant="outlined"
                              sx={{ fontSize: '0.7rem' }}
                            />
                            {contact.priority <= 2 && (
                              <Chip
                                label={`Priority ${contact.priority}`}
                                size="small"
                                sx={{
                                  bgcolor: getPriorityColor(contact.priority),
                                  color: 'white',
                                  fontSize: '0.7rem'
                                }}
                              />
                            )}
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary">
                              📞 {contact.phone}
                            </Typography>
                            {contact.email && (
                              <Typography variant="body2" color="text.secondary">
                                ✉️ {contact.email}
                              </Typography>
                            )}
                          </Box>
                        }
                      />
                      <ListItemSecondaryAction>
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <IconButton
                            size="small"
                            onClick={() => handleTestContact(contact)}
                            sx={{ color: '#4caf50' }}
                          >
                            <Phone />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleOpenDialog(contact)}
                            sx={{ color: '#2196f3' }}
                          >
                            <Edit />
                          </IconButton>
                          <IconButton
                            size="small"
                            onClick={() => handleDeleteContact(contact.id)}
                            sx={{ color: '#f44336' }}
                          >
                            <Delete />
                          </IconButton>
                        </Box>
                      </ListItemSecondaryAction>
                    </ListItem>
                  </motion.div>
                ))}
              </List>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Contact Dialog */}
        <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            {editingContact ? 'Edit Contact' : 'Add New Contact'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 1 }}>
              <TextField
                autoFocus
                margin="dense"
                label="Name *"
                fullWidth
                variant="outlined"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                margin="dense"
                label="Phone Number *"
                fullWidth
                variant="outlined"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                margin="dense"
                label="Email (Optional)"
                fullWidth
                variant="outlined"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                sx={{ mb: 2 }}
              />
              <TextField
                select
                margin="dense"
                label="Relationship"
                fullWidth
                variant="outlined"
                value={formData.relationship}
                onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                SelectProps={{
                  native: true
                }}
              >
                {relationshipTypes.map((type) => (
                  <option key={type} value={type}>
                    {relationshipIcons[type]} {type}
                  </option>
                ))}
              </TextField>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button
              onClick={handleSaveContact}
              variant="contained"
              sx={{
                background: 'linear-gradient(135deg, #e91e63 0%, #ad1457 100%)'
              }}
            >
              {editingContact ? 'Update' : 'Add'} Contact
            </Button>
          </DialogActions>
        </Dialog>

        {/* Alert Snackbar */}
        {alert.show && (
          <Alert
            severity={alert.severity}
            sx={{
              position: 'fixed',
              top: 90,
              right: 16,
              zIndex: 1400
            }}
          >
            {alert.message}
          </Alert>
        )}
      </motion.div>
    </Container>
  );
};

export default EmergencyContacts;