import { 
  Container, 
  Typography, 
  Button, 
  Box 
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          marginTop: 16,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}
      >
        <Typography variant="h1" component="h1" gutterBottom color="error">
          404
        </Typography>
        
        <Typography variant="h5" component="h2" gutterBottom>
          Página no encontrada
        </Typography>
        
        <Typography variant="body1" sx={{ mb: 4 }}>
          La página que buscas no existe o no tienes permisos para acceder.
        </Typography>

        <Button
          variant="contained"
          onClick={() => navigate('/')}
          size="large"
        >
          Volver al Login
        </Button>
      </Box>
    </Container>
  );
};

export default ErrorPage;