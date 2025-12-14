import { Flex, Text, Button, Image, Box, Stack } from '@chakra-ui/react';
import { MdEdit } from 'react-icons/md';
import { Badge } from '@chakra-ui/react';
import { useState } from 'react';
import { FiHeart, FiFileText, FiCalendar, FiBookOpen, FiPhone } from 'react-icons/fi'; // Иконки

import someMan from '../../shared/assets/images/someMan.png';

import CustomNavLink from '@/shared/ui/CustomNavLink';

export const setActive = ({ isActive }: { isActive: boolean }) => (isActive ? 'active-link' : '');
const isHave = true; // удалить, потом)

const Sidebar = () => {
  const [isSidebarOpen] = useState(false);

  return (
    <Flex
      bg='neutralBg'
      direction='column'
      minHeight='100vh'
      display={{ base: isSidebarOpen ? 'flex' : 'none', md: 'flex' }}>
      <Text fontWeight='bold' fontSize='xl' p={5}>
        <Text as='span' color='blue.600'>
          Sweet
        </Text>
        <Text as='span' color='orange.400'>
          Pet
        </Text>
      </Text>

      <Box height='1px' bg='divider' />

      <Flex direction='column' bg='headerBorder' borderRadius='xl' borderWidth={1} m={5} pt={4} pr={4} pb={5} pl={4}>
        <Flex align='center'>
          <Image src={someMan} boxSize='11' borderRadius='full' mr={3} alt='avatar' />
          <Box>
            <Text fontWeight='bold' fontSize='sm'>
              Имя пользователя
            </Text>
            <Text color='gray.400' fontSize='xs'>
              user@mail.ru
            </Text>
          </Box>
        </Flex>
        <Button
          color='neutral'
          bg='sideBtn'
          h='28px'
          fontSize='xs'
          mt={4}
          borderWidth={1}
          borderColor='divider'
          borderRadius='md'
          aria-label='Редактировать профиль'>
          <MdEdit />
          Редактировать профиль
        </Button>
      </Flex>
      <Box height='1px' bg='divider' />

      <Stack ml={3} mt={3} pr={4}>
        <CustomNavLink to={'/admin'}>
          {' '}
          <Flex align='center' gap={4} p={2}>
            <FiHeart /> Мои питомцы
          </Flex>
        </CustomNavLink>
        <CustomNavLink to={'/client'}>
          {' '}
          <Flex align='center' gap={4} p={2}>
            <FiFileText /> Медицинская история
          </Flex>
        </CustomNavLink>
        <CustomNavLink to={'/doctor'}>
          {' '}
          <Flex align='center' gap={4} p={2}>
            <FiCalendar /> Запись к врачу
          </Flex>
        </CustomNavLink>
        <CustomNavLink to={'/manager'}>
          <Flex align='center' gap={4} p={2}>
            {/* заменить isHave на валидное состояние уведомлений */}
            <FiBookOpen /> Новости{' '}
            {isHave ? (
              <Badge bg='orange' borderRadius='md' px={2} ml={20}>
                3
              </Badge>
            ) : null}
          </Flex>
        </CustomNavLink>
        <CustomNavLink to={'/'}>
          {' '}
          <Flex align='center' gap={4} p={2}>
            <FiPhone /> Контакты клиники
          </Flex>
        </CustomNavLink>
      </Stack>
      <Box height='1px' bg='divider' mt='auto' />
      <Box m={3}>
        <Text fontSize='sm' color='gray.500'>
          Версия 2.1.0
        </Text>
        <Text fontSize='sm' color='gray.500'>
          © 2024 SweetPet
        </Text>
      </Box>
    </Flex>
  );
};

export default Sidebar;
