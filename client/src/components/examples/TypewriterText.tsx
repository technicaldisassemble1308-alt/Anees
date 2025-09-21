import TypewriterText from '../TypewriterText';

export default function TypewriterTextExample() {
  return (
    <div className="p-8 bg-background">
      <h2 className="text-xl font-serif mb-4">Typewriter Effect Demo:</h2>
      <TypewriterText 
        text="My dearest love, from the moment we met, I knew you were the one..."
        speed={80}
        className="font-script text-lg text-primary"
        onComplete={() => console.log('Typewriter animation complete')}
      />
    </div>
  );
}