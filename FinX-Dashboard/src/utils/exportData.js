// Utility functions to export data to CSV

export const exportToCSV = (data, filename, headers) => {
  if (!data || data.length === 0) {
    return;
  }

  // Create CSV header
  const csvHeaders = headers.join(',');
  
  // Create CSV rows
  const csvRows = data.map(item => {
    return headers.map(header => {
      const key = header.toLowerCase().replace(/ /g, '');
      let value = '';
      
      // Map header to data key
     switch(header) {
  case 'Full Name':
    value = item.fullName || item.name || '';
    break;
  case 'Name':
    value = item.name || item.fullName || '';
    break;
  case 'Title':
    value = item.title || '';
    break;
  case 'Organization':
    value = item.organization || item.organizationName || '';
    break;
  case 'Organization Name':
    value = item.organizationName || item.organization || '';
    break;
  case 'Email':
    value = item.email || '';
    break;
  case 'Phone':
    value = item.phone || item.mobile || item.mobileNumber || '';
    break;
  case 'Mobile Number':
    value = item.mobileNumber || item.phone || item.mobile || '';
    break;
  case 'Category':
    value = item.category?.toString() || '';
    break;
  case 'Award Category':
    value = item.awardCategory || '';
    break;
  case 'Dietary Requirements':
    value = item.dietaryRequirements || '';
    break;
  case 'Message':
    value = item.additionalMessage || item.message || '';   // ✅ FIXED
    break;
  case 'Description':
    value = item.achievements || item.description || '';
    break;
  case 'Submitted At':
    value = item.submittedAt ? new Date(item.submittedAt).toLocaleString() : '';
    break;
  default:
    value = '';
}

      
      // Escape quotes and wrap in quotes if contains comma or quote
      const escapedValue = String(value).replace(/"/g, '""');
      return escapedValue.includes(',') || escapedValue.includes('"') || escapedValue.includes('\n')
        ? `"${escapedValue}"`
        : escapedValue;
    }).join(',');
  });

  // Combine headers and rows
  const csvContent = [csvHeaders, ...csvRows].join('\n');

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportRegistrationsToCSV = (registrations) => {
  const headers = [
    'Full Name',
    'Title',
    'Organization',
    'Email',
    'Phone',
    'Category',
    'Dietary Requirements',
    'Message',
    'Submitted At'
  ];
  
  const filename = `FinX_Registrations_${new Date().toISOString().split('T')[0]}`;
  exportToCSV(registrations, filename, headers);
};

export const exportNominationsToCSV = (nominations) => {
  const headers = [
    'Name',
    'Organization Name',
    'Email',
    'Mobile Number',
    'Award Category',
    'Description',
    'Submitted At'
  ];
  
  const filename = `FinX_Nominations_${new Date().toISOString().split('T')[0]}`;
  exportToCSV(nominations, filename, headers);
};