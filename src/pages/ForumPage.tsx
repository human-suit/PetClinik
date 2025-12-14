import { forumData } from '@shared/lib/forum.data';
import { Stack } from '@chakra-ui/react';

import ForumCard from '@/features/form/forum/ForumCard';

const ForumPage = () => {
  return (
    <div>
      <Stack gap={3} py={12}>
        {forumData.map(card => (
          <ForumCard key={card.id} topic={card} />
        ))}
      </Stack>
    </div>
  );
};

export default ForumPage;
