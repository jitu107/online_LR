import LRDetailCard from './LRDetailCard';

function ConsigneeDetails({ lr }) {
  return (
    <LRDetailCard
      title="Consignee Details"
      items={[
        { label: 'Name', value: lr.details?.consigneeName || lr.consignee },
        { label: 'Address', value: lr.details?.consigneeAddress },
        { label: 'GSTIN', value: lr.details?.consigneeGST },
        { label: 'Mobile Number', value: lr.details?.consigneeMobile },
      ]}
    />
  );
}

export default ConsigneeDetails;
