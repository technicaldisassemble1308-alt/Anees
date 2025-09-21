import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onScrollToStory={() => console.log('Scroll to story triggered')}
    />
  );
}