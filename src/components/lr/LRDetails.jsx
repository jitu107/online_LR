import LRInformationDetails from './LRInformationDetails';
import InvoiceDetails from './InvoiceDetails';
import ConsignorDetails from './ConsignorDetails';
import ConsigneeDetails from './ConsigneeDetails';
import FreightDetails from './FreightDetails';
import VehicleDetails from './VehicleDetails';
import RemarksDetails from './RemarksDetails';

function LRDetails({ lr }) {
  if (!lr) return null;

  return (
    <div className="lr-details-grid" id="lr-details">
      <LRInformationDetails lr={lr} />
      <InvoiceDetails lr={lr} />
      <ConsignorDetails lr={lr} />
      <ConsigneeDetails lr={lr} />
      <FreightDetails lr={lr} />
      <VehicleDetails lr={lr} />
      <RemarksDetails lr={lr} />
    </div>
  );
}

export default LRDetails;
