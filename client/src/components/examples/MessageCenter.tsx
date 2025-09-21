import MessageCenter from '../MessageCenter';

export default function MessageCenterExample() {
  return (
    <MessageCenter 
      onBack={() => console.log('Back to dashboard clicked')}
    />
  );
}