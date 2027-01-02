import { useState } from 'react';
import {
  Alert,
  Autocomplete,
  FormControl,
  FormControlLabel,
  FormLabel,
  MenuItem,
  Radio,
  RadioGroup,
  TextField,
  Snackbar,
} from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import {
  PackagePlus, CalendarClock, Clock3, CircleCheckBig, Users, Truck,
  IndianRupee, WalletCards, ArrowUpRight,
} from 'lucide-react';
import Sidebar from './components/layout/Sidebar';
import MainLayout from './components/layout/MainLayout';
import DashboardCard from './components/dashboard/DashboardCard';
import DashboardSection from './components/dashboard/DashboardSection';
import DataTable from './components/tables/DataTable';
import LRDetails from './components/lr/LRDetails';
import { lrRecords, customers, vehicles, drivers, consignments, freight, payments } from './data/mockData';

const cards = [
  { title: 'Total LR Created', value: '1,284', change: '+12.5% this month', color: '#2563eb', soft: '#eff6ff', icon: PackagePlus, target: 'lr-records' },
  { title: "Today's LR", value: '24', change: '+4 since yesterday', color: '#7c3aed', soft: '#f5f3ff', icon: CalendarClock, target: 'lr-records' },
  { title: 'Pending Deliveries', value: '38', change: '8 require attention', color: '#ea580c', soft: '#fff7ed', icon: Clock3, target: 'pending-deliveries' },
  { title: 'Completed Deliveries', value: '946', change: '+18.2% this month', color: '#059669', soft: '#ecfdf5', icon: CircleCheckBig, target: 'completed-deliveries' },
  { title: 'Total Customers', value: '156', change: '+8 new customers', color: '#0891b2', soft: '#ecfeff', icon: Users, target: 'customers' },
  { title: 'Active Vehicles', value: '42', change: '36 currently available', color: '#4f46e5', soft: '#eef2ff', icon: Truck, target: 'vehicles' },
  { title: 'Pending Payments', value: '₹2.84L', change: '14 invoices overdue', color: '#dc2626', soft: '#fef2f2', icon: IndianRupee, target: 'payments' },
  { title: 'Total Freight Amount', value: '₹38.6L', change: '+9.4% this month', color: '#0f766e', soft: '#f0fdfa', icon: WalletCards, target: 'freight' },
];

const lrColumns = [
  { key: 'lr', label: 'LR Number' }, { key: 'date', label: 'Booking Date' },
  { key: 'consignor', label: 'Consignor' }, { key: 'consignee', label: 'Consignee' },
  { key: 'origin', label: 'Origin' }, { key: 'destination', label: 'Destination' },
  { key: 'vehicle', label: 'Vehicle Number' }, { key: 'freight', label: 'Freight Amount' },
  { key: 'status', label: 'Status', status: true },
];

const tableColumns = {
  customer: [{ key: 'name', label: 'Company Name' }, { key: 'code', label: 'Code' }, { key: 'address', label: 'Address' }, { key: 'gstin', label: 'GSTIN' }, { key: 'pan', label: 'PAN' }, { key: 'phone', label: 'Phone' }, { key: 'consignments', label: 'Consignments' }, { key: 'status', label: 'Status', status: true }],
  vehicle: [{ key: 'vehicle', label: 'Vehicle Number' }, { key: 'type', label: 'Type' }, { key: 'capacity', label: 'Capacity' }, { key: 'driver', label: 'Driver' }, { key: 'trip', label: 'Current Trip' }, { key: 'status', label: 'Status', status: true }],
  driver: [{ key: 'name', label: 'Driver Name' }, { key: 'id', label: 'Driver ID' }, { key: 'phone', label: 'Phone' }, { key: 'license', label: 'License' }, { key: 'vehicle', label: 'Vehicle' }, { key: 'status', label: 'Status', status: true }],
  consignment: [{ key: 'id', label: 'Consignment ID' }, { key: 'lr', label: 'LR Number' }, { key: 'goods', label: 'Goods' }, { key: 'packages', label: 'Packages' }, { key: 'weight', label: 'Weight' }, { key: 'pickup', label: 'Pickup' }, { key: 'delivery', label: 'Delivery' }, { key: 'eta', label: 'ETA' }],
  freight: [{ key: 'lr', label: 'LR Number' }, { key: 'route', label: 'Route' }, { key: 'weight', label: 'Weight' }, { key: 'rate', label: 'Rate' }, { key: 'amount', label: 'Amount' }, { key: 'payment', label: 'Payment', status: true }],
  payment: [{ key: 'invoice', label: 'Invoice' }, { key: 'lr', label: 'LR Number' }, { key: 'party', label: 'Party' }, { key: 'due', label: 'Due Date' }, { key: 'amount', label: 'Amount' }, { key: 'paid', label: 'Paid' }, { key: 'balance', label: 'Balance' }, { key: 'status', label: 'Status', status: true }],
};

function App() {
  const [activeId, setActiveId] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [customerList, setCustomerList] = useState(customers);
  const [lrRecordList, setLrRecordList] = useState(lrRecords);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showLRForm, setShowLRForm] = useState(false);
  const [customerForm, setCustomerForm] = useState({
    name: '',
    address: '',
    gstin: '',
    pan: '',
    phone: '',
  });
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);
  const [lrForm, setLrForm] = useState(null);
  const [selectedLR, setSelectedLR] = useState(null);
  const [optionAlert, setOptionAlert] = useState('');
  const [freightOptions, setFreightOptions] = useState({
    packageTypes: ['Carton', 'Bag', 'Drum', 'Bucket'],
    weightRanges: ['1-10 kg', '11-20 kg', '21-30 kg', '31-40 kg', '40-50 kg'],
    rates: ['50', '100', '150', '200', '250'],
  });
  const [freightOptionDraft, setFreightOptionDraft] = useState({
    packageTypes: '',
    weightRanges: '',
    rates: '',
  });
  const selectedCustomerLRs = lrRecordList.filter((lr) => lr.customerCode === selectedCustomer?.code);

  const navigateTo = (id, label) => {
    setActiveId(id);
    setSidebarOpen(false);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCustomerField = (event) => {
    const { name, value } = event.target;
    setCustomerForm((current) => ({ ...current, [name]: value }));
  };

  const addCustomer = (event) => {
    event.preventDefault();
    if (!customerForm.name.trim() || !customerForm.address.trim() || !customerForm.gstin.trim() || !customerForm.pan.trim() || !customerForm.phone.trim()) return;

    const newCustomer = {
      name: customerForm.name.trim(),
      code: `CUS-${1001 + customerList.length}`,
      address: customerForm.address.trim(),
      gstin: customerForm.gstin.trim().toUpperCase(),
      pan: customerForm.pan.trim().toUpperCase(),
      phone: customerForm.phone.trim(),
      city: customerForm.address.trim().split(',').pop().trim(),
      consignments: 0,
      status: 'Active',
    };
    setCustomerList((current) => [newCustomer, ...current]);
    setSelectedCustomer(newCustomer);
    setCustomerForm({ name: '', address: '', gstin: '', pan: '', phone: '' });
    setShowCustomerForm(false);
  };

  const selectCustomer = (customer) => {
    setSelectedCustomer(customer);
    setSelectedLR(null);
    setShowLRForm(false);
    navigateTo('customers', 'Customers');
  };

  const openLRForm = () => {
    if (!selectedCustomer) return;
    const randomNumber = String(Math.floor(1000 + Math.random() * 9000));
    setLrForm({
      lrNumber: `${selectedCustomer.code}-${randomNumber}`,
      from: '',
      to: '',
      truckNumber: '',
      date: dayjs(),
      invoiceNumber: '',
      invoiceDate: dayjs(),
      ewayBill: '',
      consignorName: selectedCustomer.name,
      consignorAddress: selectedCustomer.address,
      consignorGST: selectedCustomer.gstin,
      consignorMobile: selectedCustomer.phone,
      consigneeName: '',
      consigneeAddress: '',
      consigneeGST: '',
      consigneeMobile: '',
      goods: [{ packages: '', description: '', weight: '', rate: '' }],
      freightType: 'ToPay',
      freightBilling: [{ packageType: '', weightRange: '', rate: '', quantity: '' }],
      vehicleType: '',
      vehicleNumber: '',
      vehicleDetails: '',
      driverName: '',
      driverPhone: '',
      remarks: '',
    });
    setSidebarOpen(false);
    setShowLRForm(true);
    navigateTo('customers', 'Customers');
  };

  const handleLRField = (event) => {
    const { name, value } = event.target;
    if (name === 'freightType') {
      setLrForm((current) => ({
        ...current,
        freightType: value,
        freightBilling: value === 'TBB'
          ? current.freightBilling.map((row) => ({ ...row, rate: '', quantity: row.quantity }))
          : current.freightBilling,
      }));
      return;
    }
    setLrForm((current) => ({ ...current, [name]: value }));
  };

  const handleGoodsField = (index, event) => {
    const { name, value } = event.target;
    setLrForm((current) => ({
      ...current,
      goods: current.goods.map((item, itemIndex) => (
        itemIndex === index ? { ...item, [name]: value } : item
      )),
    }));
  };

  const addGoodsRow = () => {
    setLrForm((current) => ({
      ...current,
      goods: [...current.goods, { packages: '', description: '', weight: '', rate: '' }],
    }));
  };

  const removeGoodsRow = (index) => {
    setLrForm((current) => ({
      ...current,
      goods: current.goods.length === 1
        ? current.goods
        : current.goods.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const handleFreightBillingField = (index, event) => {
    const { name, value } = event.target;
    setLrForm((current) => ({
      ...current,
      freightBilling: current.freightBilling.map((item, itemIndex) => (
        itemIndex === index ? { ...item, [name]: value } : item
      )),
    }));
  };

  const addFreightBillingRow = () => {
    setLrForm((current) => ({
      ...current,
      freightBilling: [
        ...current.freightBilling,
        { packageType: '', weightRange: '', rate: '', quantity: '' },
      ],
    }));
  };

  const removeFreightBillingRow = (index) => {
    setLrForm((current) => ({
      ...current,
      freightBilling: current.freightBilling.length === 1
        ? current.freightBilling
        : current.freightBilling.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const addFreightOption = (optionKey) => {
    const value = freightOptionDraft[optionKey].trim();
    if (!value) return;
    setFreightOptions((current) => ({
      ...current,
      [optionKey]: current[optionKey].includes(value)
        ? current[optionKey]
        : [...current[optionKey], value],
    }));
    setFreightOptionDraft((current) => ({ ...current, [optionKey]: '' }));
  };

  const removeFreightOption = (optionKey, value) => {
    const fieldName = {
      packageTypes: 'packageType',
      weightRanges: 'weightRange',
      rates: 'rate',
    }[optionKey];

    const isInUse = lrForm?.freightBilling?.some((row) => String(row[fieldName]) === String(value));
    if (isInUse) {
      setOptionAlert(`Option "${value}" is in use and cannot be deleted.`);
      return;
    }

    setFreightOptions((current) => ({
      ...current,
      [optionKey]: current[optionKey].filter((option) => option !== value),
    }));
  };

  const createLR = (event) => {
    event.preventDefault();
    if (!lrForm) return;

    const freightAmount = lrForm.goods.reduce((total, goods) => (
      total + (Number(goods.weight) || 0) * (Number(goods.rate) || 0)
    ), 0);

    const newLR = {
      lr: lrForm.lrNumber,
      date: lrForm.date.format('DD MMM YYYY'),
      consignor: lrForm.consignorName,
      consignee: lrForm.consigneeName,
      origin: lrForm.from,
      destination: lrForm.to,
      vehicle: lrForm.truckNumber,
      freight: Math.round(freightAmount).toLocaleString('en-IN'),
      status: 'Pending',
      details: lrForm,
      customerCode: selectedCustomer.code,
    };
    setLrRecordList((current) => [newLR, ...current]);
    setSelectedLR(newLR);
    setShowLRForm(false);
    navigateTo('customers', 'Customers');
  };

  const selectLR = (lr) => {
    setSelectedLR(lr);
    navigateTo('customers', 'Customers');
  };

  return (
    <div className="app-shell">
      <Snackbar
        open={Boolean(optionAlert)}
        autoHideDuration={4000}
        onClose={() => setOptionAlert('')}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setOptionAlert('')}
          severity="warning"
          variant="filled"
          sx={{ width: '100%' }}
        >
          {optionAlert}
        </Alert>
      </Snackbar>
      <Sidebar
        activeId={activeId}
        onNavigate={navigateTo}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        customers={customerList}
        selectedCustomer={selectedCustomer}
        onCustomerSelect={selectCustomer}
        onAddCustomer={() => {
          setSidebarOpen(false);
          setShowCustomerForm(true);
        }}
        lrRecords={selectedCustomerLRs}
        selectedLR={selectedLR}
        onLRSelect={selectLR}
      />
      <MainLayout onMenu={() => setSidebarOpen(true)}>
        <div id="dashboard" className="dashboard-overview">
          <div className="cards-grid">
            {cards.map((card) => (
              <DashboardCard key={card.title} card={card} onClick={() => navigateTo(card.target, card.title)} />
            ))}
          </div>
        </div>

        <DashboardSection id="lr-records" title="Recent LR Records" subtitle="Latest lorry receipts and booking activity" action="View all records">
          <DataTable columns={lrColumns} rows={selectedCustomerLRs} />
        </DashboardSection>

        <DashboardSection id="pending-deliveries" title="Pending Deliveries" subtitle="Shipments currently in transit or awaiting dispatch" action="View schedule">
          <DataTable columns={lrColumns} rows={selectedCustomerLRs.filter((row) => row.status !== 'Delivered')} />
        </DashboardSection>

        <DashboardSection id="completed-deliveries" title="Completed Deliveries" subtitle="Successfully delivered consignments" action="Delivery report">
          <DataTable columns={lrColumns} rows={selectedCustomerLRs.filter((row) => row.status === 'Delivered')} />
        </DashboardSection>

        <DashboardSection id="customers" title="Customer Management" subtitle="Customer accounts and consignment activity" action="Add customer" onAction={() => setShowCustomerForm(true)}>
          {selectedCustomer && (
            <div className="customer-details">
              <div className="customer-details-avatar">{selectedCustomer.name.charAt(0).toUpperCase()}</div>
              <div className="customer-details-main">
                <span>Selected Customer</span>
                <strong>{selectedCustomer.name}</strong>
              </div>
              <div className="customer-detail">
                <span>Customer Code</span>
                <strong>{selectedCustomer.code}</strong>
              </div>
              <div className="customer-detail">
                <span>Address</span>
                <strong>{selectedCustomer.address}</strong>
              </div>
              <div className="customer-detail">
                <span>GSTIN</span>
                <strong>{selectedCustomer.gstin}</strong>
              </div>
              <div className="customer-detail">
                <span>PAN</span>
                <strong>{selectedCustomer.pan}</strong>
              </div>
              <div className="customer-detail">
                <span>Phone Number</span>
                <strong>{selectedCustomer.phone}</strong>
              </div>
              <div className="customer-detail">
                <span>Status</span>
                <strong className={`status-badge status-${selectedCustomer.status.toLowerCase()}`}>{selectedCustomer.status}</strong>
              </div>
            </div>
          )}
          <div className="customer-lr-actions">
            <button type="button" className="create-lr-customer-button" onClick={openLRForm}>+ Create LR for {selectedCustomer?.name}</button>
          </div>
          {showLRForm && lrForm && (
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <div className="customer-lr-form">
                <div className="lr-form-heading">
                  <div><h3>Create LR</h3><p>Customer: {selectedCustomer.name}</p></div>
                  <button type="button" className="modal-close" aria-label="Close LR form" onClick={() => setShowLRForm(false)}>×</button>
                </div>
                <form className="lr-create-form" onSubmit={createLR}>
                  <div className="lr-section">
                    <h3>LR Information</h3>
                    <div className="lr-form-grid lr-form-primary">
                      <TextField label="LR Number" name="lrNumber" value={lrForm.lrNumber} onChange={handleLRField} size="small" required />
                      <TextField label="From" name="from" value={lrForm.from} onChange={handleLRField} size="small" required />
                      <TextField label="To" name="to" value={lrForm.to} onChange={handleLRField} size="small" required />
                      <TextField label="Truck Number" name="truckNumber" value={lrForm.truckNumber} onChange={handleLRField} size="small" required />
                      <DatePicker
                        label="Date"
                        value={lrForm.date}
                        onChange={(value) => setLrForm((current) => ({ ...current, date: value || dayjs() }))}
                        slotProps={{ textField: { size: 'small', fullWidth: true } }}
                      />
                    </div>
                  </div>
                  <div className="lr-section">
                    <h3>Consignor Details</h3>
                    <div className="lr-form-grid">
                      <TextField label="Consignor's Name" name="consignorName" value={lrForm.consignorName} onChange={handleLRField} size="small" required />
                      <TextField label="Address" name="consignorAddress" value={lrForm.consignorAddress} onChange={handleLRField} size="small" required />
                      <TextField label="GST Number" name="consignorGST" value={lrForm.consignorGST} onChange={handleLRField} size="small" required />
                      <TextField label="Mobile Number" name="consignorMobile" value={lrForm.consignorMobile} onChange={handleLRField} size="small" required />
                    </div>
                  </div>
                  <div className="lr-section">
                    <h3>Consignee Details</h3>
                    <div className="lr-form-grid">
                      <TextField label="Name" name="consigneeName" value={lrForm.consigneeName} onChange={handleLRField} size="small" required />
                      <TextField label="Address" name="consigneeAddress" value={lrForm.consigneeAddress} onChange={handleLRField} size="small" required />
                      <TextField label="GSTIN" name="consigneeGST" value={lrForm.consigneeGST} onChange={handleLRField} size="small" />
                      <TextField label="Mobile Number" name="consigneeMobile" value={lrForm.consigneeMobile} onChange={handleLRField} size="small" required />
                    </div>
                  </div>
                  <div className="lr-section">
                    <h3>Invoice Details</h3>
                    <div className="lr-form-grid lr-form-primary">
                      <TextField label="Invoice Number" name="invoiceNumber" value={lrForm.invoiceNumber} onChange={handleLRField} size="small" required />
                      <DatePicker
                        label="Invoice Date"
                        value={lrForm.invoiceDate}
                        onChange={(value) => setLrForm((current) => ({ ...current, invoiceDate: value || dayjs() }))}
                        slotProps={{ textField: { size: 'small', fullWidth: true } }}
                      />
                      <TextField label="E-way Bill" name="ewayBill" value={lrForm.ewayBill} onChange={handleLRField} size="small" />
                    </div>
                  </div>
                  <div className="lr-section">
                    <FormControl>
                      <FormLabel sx={{ mb: 1, fontSize: 13, fontWeight: 700, color: '#39465a' }}>Freight Type</FormLabel>
                      <RadioGroup
                        row
                        name="freightType"
                        value={lrForm.freightType}
                        onChange={handleLRField}
                      >
                        <FormControlLabel value="ToPay" control={<Radio size="small" />} label="ToPay" />
                        <FormControlLabel value="TBB" control={<Radio size="small" />} label="TBB" />
                        <FormControlLabel value="Paid" control={<Radio size="small" />} label="Paid" />
                      </RadioGroup>
                    </FormControl>

                    {(lrForm.freightType === 'ToPay' || lrForm.freightType === 'TBB' || lrForm.freightType === 'Paid') && (
                      <div className="freight-billing">
                        <div className="freight-billing-heading">
                          <h3>{lrForm.freightType} Billing Details</h3>
                        </div>
                        <div className="freight-option-editor">
                          {[
                            ['packageTypes', 'Package Types', 'Add package type'],
                            ['weightRanges', 'Weight Ranges', 'Add weight range'],
                            ['rates', 'Rate Options', 'Add rate option'],
                          ].filter(([optionKey]) => lrForm.freightType !== 'TBB' || optionKey !== 'rates').map(([optionKey, title, placeholder]) => (
                            <div className="freight-option-group" key={optionKey}>
                              <span className="freight-option-title">{title}</span>
                              <div className="freight-option-add">
                                <TextField
                                  value={freightOptionDraft[optionKey]}
                                  onChange={(event) => setFreightOptionDraft((current) => ({
                                    ...current,
                                    [optionKey]: event.target.value,
                                  }))}
                                  placeholder={placeholder}
                                  size="small"
                                />
                                <button type="button" className="option-add-button" onClick={() => addFreightOption(optionKey)}>+</button>
                              </div>
                              <div className="freight-option-chips">
                                {freightOptions[optionKey].map((option) => (
                                  <span className="freight-option-chip" key={option}>
                                    {option}
                                    <button
                                      type="button"
                                      aria-label={`Remove ${option}`}
                                      onClick={() => removeFreightOption(optionKey, option)}
                                    >
                                      ×
                                    </button>
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="freight-billing-list">
                          {lrForm.freightBilling.map((billing, index) => {
                            const amount = (Number(billing.rate) || 0) * (Number(billing.quantity) || 0);
                            return (
                              <div className={`freight-billing-row ${lrForm.freightType === 'TBB' ? 'freight-billing-row-tbb' : ''}`} key={index}>
                                <TextField
                                  select
                                  label="Package Type"
                                  name="packageType"
                                  value={billing.packageType}
                                  onChange={(event) => handleFreightBillingField(index, event)}
                                  size="small"
                                  required
                                >
                                  {freightOptions.packageTypes.map((packageType) => (
                                    <MenuItem value={packageType} key={packageType}>{packageType}</MenuItem>
                                  ))}
                                </TextField>
                                <TextField
                                  select
                                  label="Weight Range"
                                  name="weightRange"
                                  value={billing.weightRange}
                                  onChange={(event) => handleFreightBillingField(index, event)}
                                  size="small"
                                  required
                                >
                                  {freightOptions.weightRanges.map((weightRange) => (
                                    <MenuItem value={weightRange} key={weightRange}>{weightRange}</MenuItem>
                                  ))}
                                </TextField>
                                {(lrForm.freightType === 'ToPay' || lrForm.freightType === 'Paid') && (
                                  <Autocomplete
                                    freeSolo
                                    options={freightOptions.rates}
                                    value={billing.rate}
                                    onChange={(_, value) => {
                                      setLrForm((current) => ({
                                        ...current,
                                        freightBilling: current.freightBilling.map((row, rowIndex) => (
                                          rowIndex === index ? { ...row, rate: value ?? '' } : row
                                        )),
                                      }));
                                    }}
                                    onInputChange={(_, value) => {
                                      setLrForm((current) => ({
                                        ...current,
                                        freightBilling: current.freightBilling.map((row, rowIndex) => (
                                          rowIndex === index ? { ...row, rate: value } : row
                                        )),
                                      }));
                                    }}
                                    renderInput={(params) => (
                                      <TextField {...params} label="Rate" name="rate" size="small" required />
                                    )}
                                  />
                                )}
                                <TextField
                                  label="Quantity"
                                  name="quantity"
                                  type="text"
                                  value={billing.quantity}
                                  onChange={(event) => {
                                    const value = event.target.value.replace(/\D/g, '');
                                    handleFreightBillingField(index, {
                                      target: { name: 'quantity', value },
                                    });
                                  }}
                                  size="small"
                                  required
                                  inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                                />
                                {(lrForm.freightType === 'ToPay' || lrForm.freightType === 'Paid') && (
                                  <TextField
                                    label="Amount"
                                    value={amount.toLocaleString('en-IN')}
                                    size="small"
                                    InputProps={{ readOnly: true }}
                                  />
                                )}
                                <button
                                  type="button"
                                  className="remove-goods-button"
                                  aria-label={`Remove freight billing row ${index + 1}`}
                                  onClick={() => removeFreightBillingRow(index)}
                                  disabled={lrForm.freightBilling.length === 1}
                                >
                                  ×
                                </button>
                              </div>
                            );
                          })}
                        </div>
                        <div className="freight-billing-actions">
                          <button type="button" className="add-goods-button" onClick={addFreightBillingRow}>+ Add Row</button>
                        </div>
                        {(lrForm.freightType === 'ToPay' || lrForm.freightType === 'Paid') && (
                          <div className="freight-billing-total">
                            <span>Total Amount</span>
                            <strong>
                              ₹{lrForm.freightBilling.reduce((total, billing) => (
                                total + ((Number(billing.rate) || 0) * (Number(billing.quantity) || 0))
                              ), 0).toLocaleString('en-IN')}
                            </strong>
                          </div>
                        )}
                      </div>
                    )}
                    <div className="freight-billing-total freight-billing-quantity-total">
                      <span>Total Quantity</span>
                      <strong>
                        {lrForm.freightBilling.reduce((total, billing) => (
                          total + (Number(billing.quantity) || 0)
                        ), 0).toLocaleString('en-IN')}
                      </strong>
                    </div>
                  </div>
                  <div className="lr-section">
                    <h3>Vehicle Type</h3>
                    <div className="lr-form-grid lr-form-primary">
                      <TextField label="Vehicle Type" name="vehicleType" value={lrForm.vehicleType} onChange={handleLRField} size="small" required />
                      <TextField label="Vehicle Number" name="vehicleNumber" value={lrForm.vehicleNumber} onChange={handleLRField} size="small" required />
                      <TextField label="Vehicle Details" name="vehicleDetails" value={lrForm.vehicleDetails} onChange={handleLRField} size="small" />
                      <TextField label="Driver Name" name="driverName" value={lrForm.driverName} onChange={handleLRField} size="small" required />
                      <TextField label="Driver Phone Number" name="driverPhone" value={lrForm.driverPhone} onChange={handleLRField} size="small" required />
                    </div>
                  </div>
                  <div className="lr-section">
                    <h3>Remarks</h3>
                    <TextField
                      label="Description"
                      name="remarks"
                      value={lrForm.remarks}
                      onChange={handleLRField}
                      size="small"
                      fullWidth
                      multiline
                      minRows={3}
                    />
                  </div>
                  <div className="lr-form-actions">
                    <button type="button" className="cancel-button" onClick={() => setShowLRForm(false)}>Cancel</button>
                    <button type="submit" className="save-button">Create LR</button>
                  </div>
                </form>
              </div>
            </LocalizationProvider>
          )}
          {selectedCustomer && (
            <div className="customer-lr-section">
              <div className="customer-lr-heading">
                <div><h3>Customer LRs</h3><p>{selectedCustomer.name}</p></div>
                <span>{selectedCustomerLRs.length} LR(s)</span>
              </div>
              {selectedCustomerLRs.length > 0 ? (
                <div className="customer-lr-list">
                  {selectedCustomerLRs.map((lr) => (
                    <button
                      type="button"
                      key={lr.lr}
                      className={`customer-lr-item ${selectedLR?.lr === lr.lr ? 'selected' : ''}`}
                      onClick={() => setSelectedLR(lr)}
                    >
                      <span className="lr-list-icon">LR</span>
                      <span className="lr-list-main"><strong>{lr.lr}</strong><small>{lr.origin} → {lr.destination}</small></span>
                      <span className={`status-badge status-${lr.status.toLowerCase().replaceAll(' ', '-')}`}>{lr.status}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="empty-lr-state">No LR created for this customer yet.</div>
              )}
            </div>
          )}
          {selectedLR && selectedLR.customerCode === selectedCustomer?.code && (
            <LRDetails lr={selectedLR} />
          )}
          <DataTable columns={tableColumns.customer} rows={customerList} />
        </DashboardSection>

        <DashboardSection id="vehicles" title="Vehicle Management" subtitle="Fleet availability and trip assignments" action="Add vehicle">
          <DataTable columns={tableColumns.vehicle} rows={vehicles} />
        </DashboardSection>

        <DashboardSection id="drivers" title="Driver Management" subtitle="Driver roster and duty status" action="Add driver">
          <DataTable columns={tableColumns.driver} rows={drivers} />
        </DashboardSection>

        <DashboardSection id="consignments" title="Consignment Management" subtitle="Goods movement and expected arrival details" action="Create consignment">
          <DataTable columns={tableColumns.consignment} rows={consignments} />
        </DashboardSection>

        <DashboardSection id="freight" title="Freight Management" subtitle="Freight charges and route-wise pricing" action="Freight report">
          <DataTable columns={tableColumns.freight} rows={freight} />
        </DashboardSection>

        <DashboardSection id="payments" title="Payment Management" subtitle="Pending and completed transport invoices" action="Add payment">
          <DataTable columns={tableColumns.payment} rows={payments} />
        </DashboardSection>

        <DashboardSection id="reports" title="Reports" subtitle="Operational performance at a glance">
          <div className="report-grid">
            {[
              ['Monthly LR Volume', '312', '+8.4%', '#2563eb'],
              ['On-Time Delivery', '94.2%', '+2.1%', '#059669'],
              ['Revenue Collected', '₹12.8L', '+11.6%', '#7c3aed'],
              ['Outstanding Balance', '₹2.84L', '-4.2%', '#ea580c'],
            ].map(([title, value, change, color]) => (
              <article className="report-card" key={title}>
                <div className="report-icon" style={{ background: `${color}12`, color }}><ArrowUpRight size={18} /></div>
                <p>{title}</p><strong>{value}</strong><span>{change} this month</span>
              </article>
            ))}
          </div>
        </DashboardSection>

        <DashboardSection id="settings" title="Settings" subtitle="Configure your workspace preferences">
          <div className="settings-card">
            {[
              ['Company profile', 'Update business and branding details'],
              ['LR preferences', 'Configure numbering and document defaults'],
              ['Notifications', 'Manage email and application alerts'],
              ['Security', 'Password and account access settings'],
            ].map(([title, description]) => (
              <button type="button" className="setting-row" key={title}>
                <span><strong>{title}</strong><small>{description}</small></span>
                <span className="setting-arrow">›</span>
              </button>
            ))}
          </div>
        </DashboardSection>

        {showCustomerForm && (
          <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
            if (event.target === event.currentTarget) setShowCustomerForm(false);
          }}>
            <form className="customer-modal" onSubmit={addCustomer}>
              <div className="modal-heading">
                <div>
                  <h2>Add New Customer</h2>
                  <p>Create a customer record for future consignments.</p>
                </div>
                <button type="button" className="modal-close" aria-label="Close" onClick={() => setShowCustomerForm(false)}>×</button>
              </div>
              <div className="customer-form-grid">
                <label>
                  Company name
                  <input name="name" value={customerForm.name} onChange={handleCustomerField} placeholder="Enter company name" required />
                </label>
                <label>
                  Address
                  <input name="address" value={customerForm.address} onChange={handleCustomerField} placeholder="Street, area, city" required />
                </label>
                <label>
                  GSTIN
                  <input name="gstin" value={customerForm.gstin} onChange={handleCustomerField} placeholder="Enter 15-character GSTIN" required />
                </label>
                <label>
                  PAN
                  <input name="pan" value={customerForm.pan} onChange={handleCustomerField} placeholder="Enter 10-character PAN" required />
                </label>
                <label>
                  Phone number
                  <input name="phone" value={customerForm.phone} onChange={handleCustomerField} placeholder="+91 98765 43210" required />
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="cancel-button" onClick={() => setShowCustomerForm(false)}>Cancel</button>
                <button type="submit" className="save-button">Save customer</button>
              </div>
            </form>
          </div>
        )}
      </MainLayout>
    </div>
  );
}

export default App;
