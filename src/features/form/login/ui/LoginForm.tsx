import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Container, Stack, Text, Button, Flex, Checkbox, Field, Input, Icon } from '@chakra-ui/react';
import { FiAlertCircle } from 'react-icons/fi';

import { FormValues } from '../model/types';

import { PasswordInput } from '@/components/ui/password-input';

function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    mode: 'onChange',
  });

  const onSubmit = (value: FormValues) => {
    console.log(value);
  };

  return (
    <Container maxW={364} minH={560} p={0} borderRadius='2xl' overflow='hidden' display='flex' flexDirection='column'>
      <Stack bg='white' padding={6} align='center'>
        <Text fontSize='headingSm' color='black'>
          Добро пожаловать!
        </Text>

        <Text fontSize='label' color='gray.600'>
          Войдите в свой аккаунт SweetPet
        </Text>
      </Stack>

      <Stack gap={0} bg='sweetpet.primary.50' flex='1' overflow='auto'>
        <form
          onSubmit={handleSubmit(onSubmit)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              handleSubmit(onSubmit)();
            }
          }}>
          <Stack gap='4' align='flex-start' p={6}>
            <Field.Root invalid={!!errors.login} mt={4} style={{ position: 'relative', paddingBottom: '15px' }}>
              <Field.Label htmlFor='login' fontSize='minlabel' fontWeight='medium' color='gray.700'>
                Логин
              </Field.Label>
              <Input
                id='login'
                placeholder='Введите ваш логин'
                autoComplete='username'
                autoFocus
                {...register('login', {
                  required: 'Логин обязателен для заполнения',
                })}
                fontSize='minlabel'
                fontWeight='regular'
                color='gray.800'
                borderColor='gray.300'
                bg={errors.login ? 'error.50' : 'white'}
                style={{ display: 'block' }}
              />
              <Field.ErrorText
                fontSize='xs'
                color='red.500'
                style={{
                  position: 'absolute',
                  left: 2,
                  bottom: -7,
                  display: 'flex',
                  alignItems: 'center',
                  height: 15,
                }}>
                <Icon aria-hidden='true'>
                  <FiAlertCircle />
                </Icon>
                {errors.login?.message}
              </Field.ErrorText>
            </Field.Root>

            <Field.Root invalid={!!errors.password} style={{ position: 'relative' }}>
              <Field.Label htmlFor='password' fontSize='minlabel' fontWeight='medium' color='gray.700'>
                Пароль
              </Field.Label>
              <PasswordInput
                id='password'
                placeholder='Введите ваш пароль'
                type='password'
                autoComplete='current-password'
                {...register('password', {
                  required: 'Введите пароль',
                  minLength: {
                    value: 4,
                    message: 'Пароль должен содержать минимум 4 символа',
                  },
                })}
                fontSize='minlabel'
                fontWeight='regular'
                color='gray.800'
                borderColor='gray.300'
                bg={errors.password ? 'error.50' : 'white'}
                style={{ display: 'block' }}
              />
              <Field.ErrorText
                fontSize='xs'
                color='red.500'
                style={{
                  position: 'absolute',
                  left: 2,
                  bottom: -20,
                  display: 'flex',
                  alignItems: 'center',
                  height: 15,
                }}>
                {errors.password?.message}
              </Field.ErrorText>
            </Field.Root>

            <Flex justify='space-between' align='center' width='100%' mt={4} mb={2}>
              <Checkbox.Root size='sm'>
                <Checkbox.HiddenInput />
                <Checkbox.Control
                  bg='white'
                  borderColor='sweetpet.gray.400'
                  _checked={{
                    bg: 'sweetpet.primary.600',
                    borderColor: 'sweetpet.primary.600',
                    color: 'white',
                  }}
                />
                <Checkbox.Label fontSize='minlabel' fontWeight='medium' color='gray.800'>
                  Запомнить меня
                </Checkbox.Label>
              </Checkbox.Root>

              <Link to='/auth/forgot'>
                <Text fontSize='minlabel' fontWeight='medium' color='sweetpet.primary.700'>
                  Забыли пароль?
                </Text>
              </Link>
            </Flex>

            <Button
              type='submit'
              w='100%'
              size='md'
              bg='brand'
              _hover={{ bg: 'btnHover' }}
              disabled={!isValid}
              fontSize='label'
              fontWeight='medium'
              color='white'>
              Войти в систему
            </Button>
          </Stack>
        </form>

        <Stack align='center' gap={0}>
          <Link to='/auth/register'>
            <Text pb={3} fontSize='minlabel' color='gray.600'>
              Еще нет аккаунта?
            </Text>
          </Link>

          <Link to='/auth/register'>
            <Button
              w={308}
              size='md'
              bg='btnAccount'
              borderColor='sweetpet.primary.200'
              _hover={{ bg: 'btnAccountHover' }}
              color='sweetpet.primary.700'
              fontSize='minlabel'
              fontWeight='medium'>
              Создать новый аккаунт
            </Button>
          </Link>
        </Stack>
      </Stack>
    </Container>
  );
}

export default LoginForm;
