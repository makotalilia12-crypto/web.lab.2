import React from 'react';
import {
  IconButton,
  Tooltip,
  FormControlLabel,
  Switch,
  Box,
  Typography,
} from '@mui/material';
import { useThemeContext } from '../contexts/ThemeContext';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useThemeContext();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Brightness7Icon sx={{ color: isDarkMode ? 'grey.400' : 'warning.main' }} />
      <FormControlLabel
        control={
          <Switch
            checked={isDarkMode}
            onChange={toggleTheme}
            color="default"
          />
        }
        label={
          <Typography variant="body2" sx={{ minWidth: 60 }}>
            {isDarkMode ? 'Темна' : 'Світла'}
          </Typography>
        }
      />
      <Brightness4Icon sx={{ color: isDarkMode ? 'primary.main' : 'grey.400' }} />
    </Box>
  );
};

export default ThemeToggle;