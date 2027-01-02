import LRInformationDetails from './LRInformationDetails';
import InvoiceDetails from './InvoiceDetails';
import ConsignorDetails from './ConsignorDetails';
import ConsigneeDetails from './ConsigneeDetails';
import GoodsDetails from './GoodsDetails';

function LRDetails({ lr }) {
  if (!lr) return null;

  return (
    <div className="lr-details-grid" id="lr-details">
      <LRInformationDetails lr={lr} />
      <InvoiceDetails lr={lr} />
      <ConsignorDetails lr={lr} />
      <ConsigneeDetails lr={lr} />
      <GoodsDetails lr={lr} />
    </div>
  );
}

export default LRDetails;
