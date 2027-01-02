import LRDetailCard from './LRDetailCard';

function ConsignorDetails({ lr }) {
  return (
    <LRDetailCard
      title="Consignor Details"
      items={[
        { label: 'Name', value: lr.details?.consignorName || lr.consignor },
        { label: 'Address', value: lr.details?.consignorAddress },
        { label: 'GST Number', value: lr.details?.consignorGST },
        { label: 'Mobile Number', value: lr.details?.consignorMobile },
      ]}
    />
  );
}

export default ConsignorDetails;
