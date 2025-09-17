import React, { useState, useCallback, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Divider,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import {
  Add as AddIcon,
  CloudUpload as UploadIcon,
  Description as DocumentIcon,
  CheckCircle,
  Warning,
  Schedule,
  SmartToy,
  Edit,
  Visibility,
  MoreVert,
  ExpandMore,
  Science
} from '@mui/icons-material';
import { useDropzone } from 'react-dropzone';
import { useProtocol } from '../../context/ProtocolContext';
import { useNotification } from '../../context/NotificationContext';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => (
  <div hidden={value !== index} style={{ width: '100%' }}>
    {value === index && children}
  </div>
);

const ProtocolsPage: React.FC = () => {
  const { protocols, isLoading, uploadProgress, uploadProtocol, fetchProtocols, selectProtocol, selectedProtocol } = useProtocol();
  const { success, error: notifyError } = useNotification();
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchProtocols();
  }, []); // Empty dependency array - only run once on mount

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    console.log('=== onDrop callback triggered ===');
    console.log('Accepted files:', acceptedFiles);
    console.log('Number of files:', acceptedFiles.length);

    if (acceptedFiles.length === 0) {
      console.log('ERROR: No files in acceptedFiles array');
      notifyError('No file selected');
      return;
    }

    const file = acceptedFiles[0];

    // More robust file validation
    const fileName = file.name.toLowerCase();
    const validExtensions = ['.pdf', '.doc', '.docx'];
    const validMimeTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    const hasValidExtension = validExtensions.some(ext => fileName.endsWith(ext));
    const hasValidMimeType = validMimeTypes.includes(file.type);

    if (!hasValidExtension && !hasValidMimeType) {
      notifyError('Please upload a PDF or Word document (PDF, DOC, DOCX)');
      console.error('Invalid file type:', file.type, file.name);
      console.log('Validation details:', { hasValidExtension, hasValidMimeType, fileName, fileType: file.type });
      return;
    }

    console.log('File validation passed:', { hasValidExtension, hasValidMimeType, fileName, fileType: file.type });

    if (file.size > 100 * 1024 * 1024) { // 100MB
      notifyError('File size must be less than 100MB');
      return;
    }

    try {
      console.log('Starting upload for file:', file.name, 'Type:', file.type, 'Size:', file.size);
      setIsUploading(true);
      await uploadProtocol(file);
      success(`Protocol "${file.name}" uploaded successfully. AI processing started.`);
      setUploadDialogOpen(false);
    } catch (err) {
      console.error('Upload error:', err);
      notifyError('Failed to upload protocol. Please try again.');
    } finally {
      setIsUploading(false);
    }
  }, [uploadProtocol, success, notifyError]);

  const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
    onDrop,
    onDropRejected: (rejectedFiles) => {
      console.log('Files rejected by dropzone:', rejectedFiles);
      rejectedFiles.forEach(rejection => {
        console.log('Rejection reason:', rejection.errors);
        rejection.errors.forEach(error => {
          if (error.code === 'file-invalid-type') {
            notifyError('Invalid file type. Please upload PDF, DOC, or DOCX files only.');
          } else if (error.code === 'file-too-large') {
            notifyError('File is too large. Maximum size is 100MB.');
          } else {
            notifyError(error.message);
          }
        });
      });
    },
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/msword': ['.doc']
    },
    maxSize: 100 * 1024 * 1024, // 100MB
    multiple: false,
    disabled: isUploading,
    noClick: false,
    noKeyboard: false
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'processing':
        return 'warning';
      case 'uploaded':
        return 'info';
      case 'processed':
        return 'primary';
      case 'paused':
        return 'default';
      default:
        return 'default';
    }
  };

  const filteredProtocols = protocols.filter(p =>
    filterStatus === 'all' || p.processingStatus === filterStatus
  );

  const renderProtocolCard = (protocol: any) => (
    <Box flex="1 1 350px" minWidth="350px" key={protocol._id}>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          transition: 'all 0.2s',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: 3
          }
        }}
      >
        <CardContent sx={{ flexGrow: 1 }}>
          <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={2}>
            <Typography variant="h6" fontWeight={600} sx={{ flexGrow: 1, mr: 1 }}>
              {protocol.protocolNumber}
            </Typography>
            <Chip
              label={protocol.processingStatus}
              size="small"
              color={getStatusColor(protocol.processingStatus)}
              variant="outlined"
            />
          </Box>

          <Typography variant="body2" color="text.secondary" mb={1}>
            {protocol.title}
          </Typography>

          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <Chip label={`Phase ${protocol.phase}`} size="small" />
            <Chip label={protocol.indication} size="small" variant="outlined" />
          </Box>

          <Typography variant="body2" color="text.secondary" mb={2}>
            {protocol.sponsor}
          </Typography>

          {protocol.processingStatus === 'active' && (
            <Box>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                <Typography variant="body2">
                  {protocol.totalEnrollment} / {protocol.targetEnrollment} enrolled
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {protocol.enrollmentPercentage}%
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={protocol.enrollmentPercentage}
                sx={{ mb: 2 }}
              />
            </Box>
          )}

          {protocol.aiExtraction && (
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <SmartToy fontSize="small" color="primary" />
              <Typography variant="caption" color="text.secondary">
                AI Confidence: {Math.round(protocol.aiExtraction.confidence * 100)}%
              </Typography>
            </Box>
          )}

          <Box display="flex" gap={1} mt="auto">
            <Button
              size="small"
              startIcon={<Visibility />}
              onClick={() => selectProtocol(protocol)}
              variant="outlined"
            >
              View Details
            </Button>
            {protocol.processingStatus === 'processed' && (
              <Button
                size="small"
                startIcon={<Edit />}
                color="primary"
              >
                Review
              </Button>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );

  const renderCriteriaSection = (title: string, criteria: any[], type: 'inclusion' | 'exclusion') => (
    <Box mb={3}>
      <Typography variant="h6" gutterBottom fontWeight={600} color={type === 'inclusion' ? 'success.main' : 'error.main'}>
        {title} ({criteria.length})
      </Typography>
      {criteria.map((criterion, index) => (
        <Accordion key={criterion.id} defaultExpanded={index < 3}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Box display="flex" alignItems="center" gap={2} width="100%">
              <Typography variant="body2" sx={{ flexGrow: 1 }}>
                {criterion.text}
              </Typography>
              <Box display="flex" alignItems="center" gap={1}>
                <Chip
                  label={`${Math.round(criterion.aiConfidence * 100)}%`}
                  size="small"
                  color={criterion.aiConfidence > 0.9 ? 'success' : criterion.aiConfidence > 0.7 ? 'warning' : 'error'}
                />
                {criterion.reviewed ? (
                  <CheckCircle fontSize="small" color="success" />
                ) : (
                  <Warning fontSize="small" color="warning" />
                )}
              </Box>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <Typography variant="body2" color="text.secondary" mb={1}>
                Category: <strong>{criterion.category}</strong> | Priority: <strong>{criterion.priority}</strong>
              </Typography>
              {criterion.structured && (
                <Box mb={2}>
                  <Typography variant="body2" fontWeight={600} mb={1}>Structured Data:</Typography>
                  <Typography variant="body2" component="pre" sx={{
                    bgcolor: 'grey.100',
                    p: 1,
                    borderRadius: 1,
                    fontSize: '0.8rem',
                    fontFamily: 'monospace'
                  }}>
                    {JSON.stringify(criterion.structured, null, 2)}
                  </Typography>
                </Box>
              )}
              {criterion.notes && (
                <Alert severity="info" sx={{ mt: 1 }}>
                  <Typography variant="body2">{criterion.notes}</Typography>
                </Alert>
              )}
            </Box>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );

  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={4}>
        <Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Protocol Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            AI-powered protocol parsing and eligibility criteria extraction
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setUploadDialogOpen(true)}
          size="large"
        >
          Upload Protocol
        </Button>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(_, newValue) => setTabValue(newValue)}>
          <Tab label="All Protocols" />
          <Tab label="Protocol Details" disabled={!selectedProtocol} />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        {/* Filters */}
        <Box display="flex" alignItems="center" gap={2} mb={3}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              label="Status"
            >
              <MenuItem value="all">All Status</MenuItem>
              <MenuItem value="uploaded">Uploaded</MenuItem>
              <MenuItem value="processing">Processing</MenuItem>
              <MenuItem value="processed">Processed</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="completed">Completed</MenuItem>
            </Select>
          </FormControl>
          <Typography variant="body2" color="text.secondary">
            {filteredProtocols.length} protocol{filteredProtocols.length !== 1 ? 's' : ''}
          </Typography>
        </Box>

        {/* Protocols Grid */}
        <Box display="flex" gap={3} flexWrap="wrap">
          {isLoading ? (
            <Box width="100%">
              <Card>
                <CardContent>
                  <Box display="flex" alignItems="center" justifyContent="center" py={4}>
                    <Typography>Loading protocols...</Typography>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ) : filteredProtocols.length === 0 ? (
            <Box width="100%">
              <Card>
                <CardContent>
                  <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" py={8}>
                    <Science sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" mb={1}>
                      No protocols found
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={3}>
                      Upload your first protocol document to get started
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={() => setUploadDialogOpen(true)}
                    >
                      Upload Protocol
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ) : (
            filteredProtocols.map(protocol => renderProtocolCard(protocol))
          )}
        </Box>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        {selectedProtocol && (
          <Box display="flex" gap={3} flexWrap="wrap">
            <Box flex="2" minWidth="600px">
              <Card>
                <CardContent>
                  <Typography variant="h5" gutterBottom fontWeight={600}>
                    {selectedProtocol.title}
                  </Typography>
                  <Typography variant="h6" color="primary" mb={2}>
                    {selectedProtocol.protocolNumber}
                  </Typography>

                  <Box display="flex" gap={2} mb={4} flexWrap="wrap">
                    <Box flex="1" minWidth="250px">
                      <Typography variant="body2" color="text.secondary">Sponsor</Typography>
                      <Typography variant="body1">{selectedProtocol.sponsor}</Typography>
                    </Box>
                    <Box flex="1" minWidth="250px">
                      <Typography variant="body2" color="text.secondary">Phase</Typography>
                      <Typography variant="body1">Phase {selectedProtocol.phase}</Typography>
                    </Box>
                    <Box flex="1" minWidth="250px">
                      <Typography variant="body2" color="text.secondary">Primary Endpoint</Typography>
                      <Typography variant="body1">{selectedProtocol.primaryEndpoint}</Typography>
                    </Box>
                    <Box flex="1" minWidth="250px">
                      <Typography variant="body2" color="text.secondary">Target Enrollment</Typography>
                      <Typography variant="body1">{selectedProtocol.targetEnrollment}</Typography>
                    </Box>
                  </Box>

                  {renderCriteriaSection('Inclusion Criteria', selectedProtocol.inclusionCriteria, 'inclusion')}
                  {renderCriteriaSection('Exclusion Criteria', selectedProtocol.exclusionCriteria, 'exclusion')}
                </CardContent>
              </Card>
            </Box>

            <Box flex="1" minWidth="400px">
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom fontWeight={600}>
                    Protocol Status
                  </Typography>
                  <Box mb={3}>
                    <Chip
                      label={selectedProtocol.processingStatus}
                      color={getStatusColor(selectedProtocol.processingStatus)}
                      sx={{ mb: 2 }}
                    />
                    {selectedProtocol.aiExtraction && (
                      <Box>
                        <Typography variant="body2" color="text.secondary" mb={1}>
                          AI Processing Details
                        </Typography>
                        <Typography variant="body2">
                          Model: {selectedProtocol.aiExtraction.model}
                        </Typography>
                        <Typography variant="body2">
                          Confidence: {Math.round(selectedProtocol.aiExtraction.confidence * 100)}%
                        </Typography>
                        <Typography variant="body2">
                          Processed: {new Date(selectedProtocol.aiExtraction.extractedAt).toLocaleDateString()}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {selectedProtocol.processingStatus === 'active' && (
                    <Box>
                      <Typography variant="h6" gutterBottom fontWeight={600}>
                        Enrollment Progress
                      </Typography>
                      <Box mb={1}>
                        <Typography variant="body2">
                          {selectedProtocol.totalEnrollment} / {selectedProtocol.targetEnrollment} patients
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={selectedProtocol.enrollmentPercentage}
                        sx={{ mb: 2 }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {selectedProtocol.activeSitesCount} active site{selectedProtocol.activeSitesCount !== 1 ? 's' : ''}
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Box>
          </Box>
        )}
      </TabPanel>

      {/* Upload Dialog */}
      <Dialog open={uploadDialogOpen} onClose={() => setUploadDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            <UploadIcon />
            Upload Protocol Document
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" mb={3}>
            Upload a PDF or Word document containing your clinical trial protocol.
            Our AI will automatically extract inclusion/exclusion criteria and key study information.
          </Typography>

          <Box
            {...getRootProps()}
            onClick={() => {
              console.log('=== Dropzone area clicked ===');
              console.log('isDragActive:', isDragActive);
              console.log('isUploading:', isUploading);
            }}
            sx={{
              border: '2px dashed',
              borderColor: isDragActive ? 'primary.main' : 'grey.300',
              borderRadius: 2,
              p: 6,
              textAlign: 'center',
              cursor: 'pointer',
              bgcolor: isDragActive ? 'action.hover' : 'background.default',
              transition: 'all 0.2s'
            }}
          >
            <input {...getInputProps()} />
            <UploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
            {isDragActive ? (
              <Typography>Drop the protocol document here...</Typography>
            ) : (
              <>
                <Typography variant="h6" mb={1}>
                  Drag & drop your protocol here
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  or click to select a file
                </Typography>
                <Typography variant="caption" color="text.secondary" mt={1} display="block">
                  Supported formats: PDF, DOC, DOCX (max 100MB)
                </Typography>
              </>
            )}
          </Box>

          {/* Debug section - temporary */}
          <Box mt={2} p={2} bgcolor="grey.100" borderRadius={1}>
            <Typography variant="body2" fontWeight="bold" mb={1}>Debug Info:</Typography>
            <Typography variant="caption" display="block">Dropzone active: {isDragActive ? 'Yes' : 'No'}</Typography>
            <Typography variant="caption" display="block">Is uploading: {isUploading ? 'Yes' : 'No'}</Typography>
            <Typography variant="caption" display="block">Upload progress: {uploadProgress}%</Typography>
            <Button
              size="small"
              variant="outlined"
              sx={{ mt: 1 }}
              onClick={() => {
                console.log('=== Debug button clicked ===');
                console.log('uploadProtocol function:', typeof uploadProtocol);
                console.log('isUploading:', isUploading);
                console.log('Current dropzone config:', { isDragActive });

                // Test with a fake file object
                const fakeFile = new File(['test content'], 'test-protocol.pdf', {
                  type: 'application/pdf',
                  lastModified: Date.now()
                });
                console.log('Testing with fake file:', fakeFile);
                onDrop([fakeFile]);
              }}
            >
              Test Upload (Debug)
            </Button>
          </Box>

          {isUploading && (
            <Box mt={3}>
              <Typography variant="body2" mb={1}>
                Processing protocol... {uploadProgress}%
              </Typography>
              <LinearProgress variant="determinate" value={uploadProgress} />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUploadDialogOpen(false)} disabled={isUploading}>
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProtocolsPage;