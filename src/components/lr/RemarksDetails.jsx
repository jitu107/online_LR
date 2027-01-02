import LRDetailCard from './LRDetailCard';

function RemarksDetails({ lr }) {
  return (
    <LRDetailCard
      title="Remarks"
      items={[
        { label: 'Description', value: lr.details?.remarks },
      ]}
    />
  );
}

export default RemarksDetails;
