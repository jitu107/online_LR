import LRDetailCard from './LRDetailCard';

function LRInformationDetails({ lr }) {
  return (
    <LRDetailCard
      title="LR Information"
      items={[
        { label: 'LR Number', value: lr.lr },
        { label: 'Booking Date', value: lr.date },
        { label: 'From', value: lr.details?.from || lr.origin },
        { label: 'To', value: lr.details?.to || lr.destination },
        { label: 'Truck Number', value: lr.details?.truckNumber || lr.vehicle },
      ]}
    />
  );
}

export default LRInformationDetails;
