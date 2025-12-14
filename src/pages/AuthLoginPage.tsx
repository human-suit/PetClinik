import React from 'react';
import { Container } from '@chakra-ui/react';

import LoginForm from '../features/form/login/ui/LoginForm';

const AuthLoginPage: React.FC = () => {
  return (
    <Container maxW='md' py={8}>
      <LoginForm />
    </Container>
  );
};

export default AuthLoginPage;
