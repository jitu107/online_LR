import LRDetailCard from './LRDetailCard';

function GoodsDetails({ lr }) {
  return (
    <LRDetailCard
      title="Goods Details"
      items={[
        { label: 'Packages', value: lr.details?.packages },
        { label: 'Description', value: lr.details?.description },
        { label: 'Weight', value: lr.details?.weight },
        { label: 'Rate', value: lr.details?.rate },
        { label: 'Freight Amount', value: lr.freight },
      ]}
    />
  );
}

export default GoodsDetails;
