# LR Details Components

## Purpose

The LR details view is split into reusable React components so each information section can be maintained independently.

## Components

- `src/components/lr/LRDetails.jsx`
  - Container component for the complete LR details view.
- `src/components/lr/LRDetailCard.jsx`
  - Shared card layout for title and label/value detail rows.
- `src/components/lr/LRInformationDetails.jsx`
  - LR number, date, origin, destination, and truck number.
- `src/components/lr/InvoiceDetails.jsx`
  - Invoice number, invoice date, and E-way bill.
- `src/components/lr/ConsignorDetails.jsx`
  - Consignor name, address, GST number, and mobile number.
- `src/components/lr/ConsigneeDetails.jsx`
  - Consignee name, address, GSTIN, and mobile number.
- `src/components/lr/GoodsDetails.jsx`
  - Supports multiple goods rows.
  - Displays packages, description, weight, and rate for each row.
  - Displays the combined freight amount.

## Usage

`LRDetails` receives one `lr` object and renders all LR sections in the `lr-details-grid` layout.

```jsx
<LRDetails lr={selectedLR} />
```

The details remain specific to the selected customer. The components use `lr.customerCode` only through the parent page and do not create or fetch LR records themselves.
