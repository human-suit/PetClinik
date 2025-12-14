import { AppointmentForm, CtaSection, Hero, WhyChoose } from '@widgets/landing';

import AboutClinic from '@/widgets/landing/ui/AboutClinic';

const Landing = () => {
  return (
    <>
      <Hero />
      <WhyChoose />
      <AppointmentForm />
      <AboutClinic />
      <CtaSection />
    </>
  );
};

export default Landing;
