import ImageShowcase from '../ImageShowcase';

export default function ImageShowcaseExample() {
  return (
    <ImageShowcase 
      onBack={() => console.log('Back to dashboard clicked')}
    />
  );
}