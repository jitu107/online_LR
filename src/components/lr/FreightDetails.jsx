import LRDetailCard from './LRDetailCard';

function FreightDetails({ lr }) {
  const freightType = lr.details?.freightType || '-';
  const billingRows = lr.details?.freightBilling || [];
  const billingTotal = billingRows.reduce((total, row) => (
    total + (Number(row.rate) || 0) * (Number(row.quantity) || 0)
  ), 0);

  return (
    <LRDetailCard
      title="Freight Details"
      items={[
        { label: 'Freight Type', value: freightType },
        ...(freightType === 'ToPay'
          ? [
              {
                label: 'Billing',
                value: billingRows.map((row) => (
                  `${row.packageType || '-'} / ${row.weightRange || '-'} / ₹${row.rate || 0} × ${row.quantity || 0}`
                )).join(' | ') || '-',
              },
              { label: 'Billing Amount', value: `₹${Math.round(billingTotal).toLocaleString('en-IN')}` },
            ]
          : freightType === 'Paid'
            ? [
                {
                  label: 'Billing',
                  value: billingRows.map((row) => (
                    `${row.packageType || '-'} / ${row.weightRange || '-'} / ₹${row.rate || 0} × ${row.quantity || 0}`
                  )).join(' | ') || '-',
                },
                { label: 'Billing Amount', value: `₹${Math.round(billingTotal).toLocaleString('en-IN')}` },
              ]
          : freightType === 'TBB'
            ? [
                {
                  label: 'Billing',
                  value: billingRows.map((row) => (
                    `${row.packageType || '-'} / ${row.weightRange || '-'} / Quantity ${row.quantity || 0}`
                  )).join(' | ') || '-',
                },
              ]
            : []),
      ]}
    />
  );
}

export default FreightDetails;
