import { Container, HStack, Stack, Text, Tag, Image, Avatar, Box } from '@chakra-ui/react';
import clock from '@shared/assets/icon/icon-clock.svg';
import comment from '@shared/assets/icon/icon-comment.svg';
import type { ComponentProps } from 'react';
import { ForumTopic } from '@shared/lib/forum.data';

import { pluralize } from '@/shared/lib/pluralize';
import { timeAgo } from '@/shared/lib/timeAgo';

interface ForumCardProps {
  topic: ForumTopic;
}

const TopicTag = (props: ComponentProps<typeof Tag.Root>) => (
  <Tag.Root variant='subtle' w='max-content' borderRadius='lg' bg='tagBg' px={2} {...props} />
);

const TopicTagText = (props: ComponentProps<typeof Tag.Label>) => (
  <Tag.Label fontSize='10px' fontWeight='semibold' color='tagsForumCard' {...props} />
);

function ForumCard({ topic }: ForumCardProps) {
  return (
    <Container
      w='full'
      maxW={{ base: 'calc(100% - 32px)', md: '726px', lg: '1024px', xl: '1064px' }}
      minH={['220px', null, '181px']}
      borderRadius='2xl'
      border='1px solid'
      borderColor='gray.200'
      mx='auto'>
      <Stack py={2}>
        <HStack gap={2}>
          <Text fontSize='body' fontWeight='semibold'>
            {topic.title}
          </Text>
          {topic.pinned && (
            <TopicTag>
              <TopicTagText>Закреплено</TopicTagText>
            </TopicTag>
          )}
        </HStack>

        <Tag.Root variant='outline' size='lg' w='max-content' borderRadius='lg'>
          <Tag.Label fontSize='mobilelabel' fontWeight='semibold' color='mainTagRForumCard'>
            {topic.mainTag}
          </Tag.Label>
        </Tag.Root>

        <HStack mt={2} justify='space-between'>
          <HStack>
            {topic.avatarUrl ? (
              <Avatar.Root size='xs'>
                <Avatar.Image alt={topic.author} src={topic.avatarUrl} />
              </Avatar.Root>
            ) : (
              <Box w='24px' aria-hidden />
            )}

            <Text fontSize='minlabel' fontWeight='semibold' color='authorForumCard' pl={1}>
              {topic.author}
            </Text>
          </HStack>

          <HStack gap={0} color='infoForunCard'>
            <Image h={3} src={clock} alt='' />
            <Text fontSize='minlabel' fontWeight='regular'>
              {timeAgo(topic.lastReply, 'час')}
            </Text>
          </HStack>
        </HStack>

        <HStack gap={4}>
          <HStack gap={0}>
            <Image src={comment} />
            <Text fontSize='minlabel' fontWeight='regular' color='infoForunCard'>
              {topic.replies} {pluralize(topic.replies, 'комментарий', 'комментария', 'комментариев')}
            </Text>
          </HStack>
          <Text fontSize='minlabel' fontWeight='regular' color='infoForunCard'>
            {topic.views} {pluralize(topic.views, 'просмотр', 'просмотра', 'просмотров')}
          </Text>
        </HStack>

        <HStack my={2} gap={1} flexWrap='wrap'>
          {topic.tags.map((tag, index) => (
            <TopicTag key={`${tag}-${index}`}>
              <TopicTagText>{tag}</TopicTagText>
            </TopicTag>
          ))}
        </HStack>
      </Stack>
    </Container>
  );
}

export default ForumCard;
