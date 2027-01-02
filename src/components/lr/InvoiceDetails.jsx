import LRDetailCard from './LRDetailCard';

function InvoiceDetails({ lr }) {
  const invoiceDate = lr.details?.invoiceDate?.format
    ? lr.details.invoiceDate.format('DD MMM YYYY')
    : '-';

  return (
    <LRDetailCard
      title="Invoice Details"
      items={[
        { label: 'Invoice Number', value: lr.details?.invoiceNumber },
        { label: 'Invoice Date', value: invoiceDate },
        { label: 'E-way Bill', value: lr.details?.ewayBill },
      ]}
    />
  );
}

export default InvoiceDetails;
