import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  CssBaseline,
  Box,
  Button,
} from '@mui/material';
import { Link, useLocation } from 'react-router-dom';
import { useThemeContext } from '../contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';

const Layout = ({ children }) => {
  const { isDarkMode } = useThemeContext();
  const location = useLocation();

  return (
    <>
      <CssBaseline />
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Web Lab 2 - {isDarkMode ? '🌙 Темна тема' : '☀️ Світла тема'}
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mr: 2 }}>
            <Button
              color="inherit"
              component={Link}
              to="/"
              variant={location.pathname === '/' ? 'outlined' : 'text'}
            >
              Головна
            </Button>
            <Button
              color="inherit"
              component={Link}
              to="/users"
              variant={location.pathname === '/users' ? 'outlined' : 'text'}
            >
              Користувачі
            </Button>
          </Box>
          
          <ThemeToggle />
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {children}
      </Container>
    </>
  );
};

export default Layout;