import { Footer } from '@/widgets/footer';

interface PublicFooterProps {
  theme?: string;
}

const PublicFooter = ({ theme }: PublicFooterProps) => {
  return <Footer theme={theme ?? 'light'} />;
};

export default PublicFooter;
