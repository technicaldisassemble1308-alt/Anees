import FinalProposal from '../FinalProposal';

export default function FinalProposalExample() {
  return (
    <FinalProposal 
      onBack={() => console.log('Back to dashboard clicked')}
    />
  );
}