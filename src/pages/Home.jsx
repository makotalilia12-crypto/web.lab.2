import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Button,
} from '@mui/material';
import { Link } from 'react-router-dom';
import { 
  Palette,
  People,
  Code,
  Visibility 
} from '@mui/icons-material';

const Home = () => {
  const features = [
    {
      icon: <Palette sx={{ fontSize: 40 }} />,
      title: 'Світла/Темна тема',
      description: 'Перемикайтесь між темами в реальному часі зі збереженням вибору',
    },
    {
      icon: <People sx={{ fontSize: 40 }} />,
      title: 'Список користувачів',
      description: 'Перегляд та пошук серед користувачів з JSONPlaceholder API',
    },
    {
      icon: <Code sx={{ fontSize: 40 }} />,
      title: 'Сучасні технології',
      description: 'React, Material-UI, React Router, Context API',
    },
    {
      icon: <Visibility sx={{ fontSize: 40 }} />,
      title: 'Адаптивний дизайн',
      description: 'Оптимальне відображення на всіх пристроях',
    },
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Paper
        sx={{
          p: 5,
          mb: 4,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
          Лабораторна робота №2
        </Typography>
        <Typography variant="h5" component="h2" gutterBottom sx={{ opacity: 0.9 }}>
          React SPA зі світлою/темною темою
        </Typography>
        <Button
          variant="contained"
          size="large"
          component={Link}
          to="/users"
          sx={{
            mt: 3,
            bgcolor: 'white',
            color: 'primary.main',
            '&:hover': {
              bgcolor: 'grey.100',
            },
          }}
        >
          Переглянути користувачів
        </Button>
      </Paper>

      {/* Features Grid */}
      <Typography variant="h4" component="h2" gutterBottom textAlign="center" sx={{ mb: 4 }}>
        Особливості проекту
      </Typography>
      
      <Grid container spacing={3}>
        {features.map((feature, index) => (
          <Grid item xs={12} md={6} key={index}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: 'center', p: 4 }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                  {feature.icon}
                </Box>
                <Typography variant="h6" component="h3" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {feature.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Instructions */}
      <Paper sx={{ p: 3, mt: 4 }}>
        <Typography variant="h5" component="h3" gutterBottom>
          Інструкція з використання
        </Typography>
        <Typography variant="body1" paragraph>
          1. Використовуйте перемикач у верхній панелі для зміни теми
        </Typography>
        <Typography variant="body1" paragraph>
          2. Перейдіть на сторінку "Користувачі" для перегляду списку
        </Typography>
        <Typography variant="body1" paragraph>
          3. Використовуйте поле пошуку для фільтрації користувачів
        </Typography>
        <Typography variant="body1">
          4. Ваш вибір теми зберігається автоматично
        </Typography>
      </Paper>
    </Box>
  );
};

export default Home;