import MusicPlayer from '../MusicPlayer';

export default function MusicPlayerExample() {
  return (
    <MusicPlayer 
      onBack={() => console.log('Back to dashboard clicked')}
    />
  );
}