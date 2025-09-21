import ProposalDashboard from '../ProposalDashboard';

export default function ProposalDashboardExample() {
  return (
    <ProposalDashboard 
      onShowImages={() => console.log('Show images clicked')}
      onShowMessages={() => console.log('Show messages clicked')}
      onPlayMusic={() => console.log('Play music clicked')}
      onShowProposal={() => console.log('Show proposal clicked')}
    />
  );
}