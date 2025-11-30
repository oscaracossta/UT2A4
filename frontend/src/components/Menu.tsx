import React, { useState, useEffect } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Typography,
  IconButton
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  Assessment as ReportsIcon,
  AdminPanelSettings,
  Person
} from '@mui/icons-material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from '../store/index';
import { authActions } from '../store/authSlice';

const MenuComponent = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const userData = useSelector((state: RootState) => state.authenticator);

  // Protección de rutas
  const isLoggedin = userData.isAutenticated;

  useEffect(() => {
    if (!isLoggedin) {
      navigate('/');
    }
  }, [isLoggedin, navigate]);

  const toggleDrawer = (open: boolean) => () => {
    setDrawerOpen(open);
  };

  const handleLogout = () => {
    dispatch(authActions.logout());
  };

  const getUserIcon = () => {
    switch (userData.userRol) {
      case 'administrador':
        return <AdminPanelSettings />;
      default:
        return <Person />;
    }
  };

  // Contenido del Drawer desplegable
  const drawerContent = (
    <Box sx={{ width: 250, height: '100vh' }} role="presentation" onClick={toggleDrawer(false)}>
      {/* Header del Drawer con info del usuario */}
      <Box sx={{ p: 2, bgcolor: 'primary.main', color: 'white', height: 120 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
            {getUserIcon()}
          </Avatar>
          <Box>
            <Typography variant="h6" noWrap>
              {userData.userName}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              {userData.userRol}
            </Typography>
          </Box>
        </Box>
      </Box>

      <List sx={{ mt: 2 }}>
        <Link to="/home" style={{ textDecoration: 'none', color: 'inherit' }}>
          <ListItem disablePadding>
            <ListItemButton selected={location.pathname === '/home'}>
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Inicio" />
            </ListItemButton>
          </ListItem>
        </Link>

        <Link to="/reports" style={{ textDecoration: 'none', color: 'inherit' }}>
          <ListItem disablePadding>
            <ListItemButton selected={location.pathname === '/reports'}>
              <ListItemIcon>
                <ReportsIcon />
              </ListItemIcon>
              <ListItemText primary="Informes" />
            </ListItemButton>
          </ListItem>
        </Link>

        {/* Botón de logout */}
        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout}>
            <ListItemIcon>
              <Person />
            </ListItemIcon>
            <ListItemText primary="Cerrar Sesión" />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      {/* Botón hamburguesa flotante */}
      <IconButton
        color="primary"
        aria-label="abrir menú"
        onClick={toggleDrawer(true)}
        sx={{
          position: 'fixed',
          top: 16,
          left: 16,
          zIndex: 1300,
          backgroundColor: 'white',
          boxShadow: 2,
          '&:hover': {
            backgroundColor: 'grey.100',
          }
        }}
      >
        <MenuIcon />
      </IconButton>

      {/* Drawer desplegable */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default MenuComponent;