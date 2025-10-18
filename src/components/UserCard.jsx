import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  Avatar,
} from '@mui/material';
import { Email, Phone, Language } from '@mui/icons-material';

const UserCard = ({ user }) => {
  return (
    <Card 
      sx={{ 
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar 
            sx={{ 
              bgcolor: 'primary.main',
              width: 56,
              height: 56,
              mr: 2,
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}
          >
            {user.name.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="h6" component="h3" gutterBottom>
              {user.name}
            </Typography>
            <Chip 
              label={`@${user.username}`} 
              size="small" 
              color="secondary" 
              variant="outlined"
            />
          </Box>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Email sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {user.email}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Phone sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
          <Typography variant="body2" color="text.secondary">
            {user.phone}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Language sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
          <Typography 
            variant="body2" 
            color="primary"
            sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
            component="a"
            href={`http://${user.website}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {user.website}
          </Typography>
        </Box>

        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
            Компанія:
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {user.company.name}
          </Typography>
          <Typography variant="caption" color="text.secondary" fontStyle="italic">
            {user.company.catchPhrase}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default UserCard;