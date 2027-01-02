import LRDetailCard from './LRDetailCard';

function VehicleDetails({ lr }) {
  return (
    <LRDetailCard
      title="Vehicle Type"
      items={[
        { label: 'Vehicle Type', value: lr.details?.vehicleType },
        { label: 'Vehicle Number', value: lr.details?.vehicleNumber || lr.vehicle },
        { label: 'Vehicle Details', value: lr.details?.vehicleDetails },
        { label: 'Driver Name', value: lr.details?.driverName },
        { label: 'Driver Phone Number', value: lr.details?.driverPhone },
      ]}
    />
  );
}

export default VehicleDetails;
