# Clinical Trial Funnel Visualization

## Overview

The Clinical Trial Funnel is a comprehensive visualization system that tracks patient progression through the 7-stage clinical trial process. It provides site-to-site comparison capabilities and detailed analytics for clinical trial recruitment.

## Funnel Stages

The funnel consists of 7 distinct stages:

1. **Early Detected Lung Cancer** - Patients with early-stage lung cancer detected
2. **Patients Eligible for Clinical Trial** - Patients who meet basic eligibility criteria
3. **Consent from Patient** - Patients who have provided informed consent
4. **Inclusion/Exclusion Criteria Check** - Patients who have passed detailed criteria assessment
5. **Doctor Approved Patients** - Patients approved by the treating physician
6. **Sent to Principal Investigator** - Patients referred to the principal investigator
7. **CRO** - Patients processed by the CRO

## Features

### Site-to-Site Comparison
- View funnel data for individual sites
- Compare performance across multiple sites
- Site ranking based on conversion rates
- Performance trends and changes

### Eligibility Scoring
- Comprehensive eligibility score calculation (0-100%)
- Factors include:
  - Age criteria (18-75 years optimal)
  - Gender criteria
  - Medical history (lung conditions)
  - Performance status (ECOG 0-1 optimal)
  - Lab values (recent results preferred)
  - Study participation status

### Interactive Visualizations
- Expandable stage details with patient information
- Conversion rate calculations between stages
- Average eligibility scores per stage
- Patient-level details and status tracking

### Data Filtering
- Time range filtering (7 days, 30 days, 90 days, 1 year)
- Protocol-specific filtering
- Site-specific data views

## API Endpoints

### GET /api/funnel/data
Retrieves funnel data for all sites or a specific site.

**Query Parameters:**
- `siteId` (optional): Filter by specific site
- `protocolId` (optional): Filter by specific protocol
- `timeRange` (optional): Time range filter (7d, 30d, 90d, 1y)

**Response:**
```json
[
  {
    "id": "site-1",
    "name": "Academic Medical Center",
    "coordinator": "Dr. Sarah Mitchell",
    "funnelData": {
      "stages": [...],
      "totalPatients": 150,
      "overallConversionRate": 30.0,
      "avgTimeToConsent": 7,
      "avgEligibilityScore": 92.5
    },
    "performance": {
      "rank": 1,
      "trend": "up",
      "change": 12
    }
  }
]
```

### GET /api/funnel/stage/:stageId/patients
Retrieves detailed patient data for a specific funnel stage.

**Path Parameters:**
- `stageId`: The funnel stage ID

**Query Parameters:**
- `siteId`: Site identifier
- `protocolId` (optional): Protocol identifier
- `limit` (optional): Number of patients to return (default: 50)
- `offset` (optional): Number of patients to skip (default: 0)

## Components

### FunnelChart Component
Main visualization component with the following props:
- `data`: Array of site data
- `selectedSite`: Currently selected site ID
- `onSiteChange`: Callback for site selection changes
- `showComparison`: Whether to show site comparison features

### Key Features:
- Interactive stage expansion
- Site performance summary
- Conversion rate calculations
- Eligibility score displays
- Patient detail views

## Usage

### In Analytics Page
```tsx
import FunnelChart from '../../components/UI/FunnelChart';

<FunnelChart
  data={funnelData}
  selectedSite={selectedSite}
  onSiteChange={setSelectedSite}
  showComparison={true}
/>
```

### Data Structure
Each site data object should contain:
- `id`: Unique site identifier
- `name`: Site name
- `coordinator`: Site coordinator name
- `funnelData`: Object containing stages and metrics
- `performance`: Object containing ranking and trend data

## Styling

The funnel uses Material-UI components with custom styling:
- Color-coded stages with distinct visual identity
- Responsive design for different screen sizes
- Interactive hover effects and animations
- Progress bars showing conversion rates

## Performance Considerations

- Data is fetched asynchronously with loading states
- Patient details are loaded on-demand when stages are expanded
- Pagination support for large patient lists
- Efficient re-rendering with React optimization

## Future Enhancements

- Real-time updates via WebSocket
- Export functionality for reports
- Advanced filtering options
- Historical trend analysis
- Custom dashboard configurations
