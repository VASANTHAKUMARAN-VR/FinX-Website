import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Search, Download, Users } from 'lucide-react';
import { exportRegistrationsToCSV } from '../utils/exportData';
import { toast } from 'sonner@2.0.3';

export default function RegistrationList({ registrations }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('submittedAt');
  const [sortDirection, setSortDirection] = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleDownload = () => {
    if (registrations.length === 0) {
      toast.error('No registration data to download');
      return;
    }
    exportRegistrationsToCSV(filteredAndSortedRegistrations);
    toast.success('Registrations downloaded successfully');
  };

  const filteredAndSortedRegistrations = registrations
    .filter((reg) => {
      const searchLower = searchTerm.toLowerCase();
      return (
        reg.fullName.toLowerCase().includes(searchLower) ||
        reg.organization.toLowerCase().includes(searchLower) ||
        reg.email.toLowerCase().includes(searchLower) ||
        reg.category.toLowerCase().includes(searchLower)
      );
    })
    .sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];
      
      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const getCategoryColor = (category) => {
    const colors = {
      'Speaker': 'bg-[#4CAF50] text-white hover:bg-[#45a049]',
      'Attendee': 'bg-[#4CAF50] text-white hover:bg-[#45a049]',
      'Panel Speaker': 'bg-[#4CAF50] text-white hover:bg-[#45a049]',
      'Sponsor': 'bg-[#4CAF50] text-white hover:bg-[#45a049]',
    };
    return colors[category] || 'bg-[#4CAF50] text-white hover:bg-[#45a049]';
  };

  if (registrations.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
          <Users className="h-8 w-8 text-gray-400" />
        </div>
        <p className="text-gray-500">No registrations found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border-t-4 border-t-[#4CAF50] overflow-hidden">
      {/* Header Section */}
      <div className="p-6 bg-gradient-to-r from-white to-gray-50">
        <div className="flex items-start gap-3 mb-2">
          <div className="p-2 bg-[#4CAF50]/10 rounded-lg">
            <Users className="h-5 w-5 text-[#4CAF50]" />
          </div>
          <div>
            <h3 className="text-[#1a4d5a] mb-1">Event Registrations</h3>
            <p className="text-gray-600 text-sm">
              All registration submissions from the FinX Conclave & Awards 2026 form
            </p>
          </div>
        </div>
      </div>

      {/* Search and Download Section */}
      <div className="px-6 py-4 bg-gray-50/50 border-y border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by name, organization, email, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-white border-gray-200 focus:ring-2 focus:ring-[#4CAF50] focus:border-[#4CAF50]"
            />
          </div>
          <Button 
            onClick={handleDownload} 
            className="flex items-center gap-2 bg-[#4CAF50] hover:bg-[#45a049] shadow-md whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            Download CSV
          </Button>
        </div>
      </div>
      <br />

      {/* Table Section */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#0a2540] hover:bg-[#0a2540] border-0">
              <TableHead 
                className="cursor-pointer hover:bg-[#1a3a52] text-white transition border-0"
                onClick={() => handleSort('fullName')}
              >
                <div className="flex items-center gap-2">
                  Full Name {sortField === 'fullName' && (
                    <span className="text-[#4CAF50]">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-[#1a3a52] text-white transition border-0"
                onClick={() => handleSort('title')}
              >
                <div className="flex items-center gap-2">
                  Title {sortField === 'title' && (
                    <span className="text-[#4CAF50]">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-[#1a3a52] text-white transition border-0"
                onClick={() => handleSort('organization')}
              >
                <div className="flex items-center gap-2">
                  Organization {sortField === 'organization' && (
                    <span className="text-[#4CAF50]">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </TableHead>
              <TableHead className="text-white border-0">Email</TableHead>
              <TableHead className="text-white border-0">Phone</TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-[#1a3a52] text-white transition border-0"
                onClick={() => handleSort('category')}
              >
                <div className="flex items-center gap-2">
                  Category {sortField === 'category' && (
                    <span className="text-[#4CAF50]">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </TableHead>
              <TableHead className="text-white border-0">Dietary</TableHead>
              <TableHead className="text-white border-0">Message</TableHead>
              <TableHead 
                className="cursor-pointer hover:bg-[#1a3a52] text-white transition border-0"
                onClick={() => handleSort('submittedAt')}
              >
                <div className="flex items-center gap-2">
                  Submitted {sortField === 'submittedAt' && (
                    <span className="text-[#4CAF50]">{sortDirection === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAndSortedRegistrations.map((reg, index) => (
              <TableRow 
                key={reg.id} 
                className={`hover:bg-[#4CAF50]/5 transition border-b border-gray-100 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
                }`}
              >
                <TableCell className="text-[#1a4d5a]">{reg.fullName}</TableCell>
                <TableCell className="text-gray-700">{reg.title}</TableCell>
                <TableCell className="text-gray-700">{reg.organization}</TableCell>
                <TableCell className="text-sm text-gray-600">{reg.email}</TableCell>
                <TableCell className="text-gray-700">{reg.phone}</TableCell>
                <TableCell>
                  <Badge className={`${getCategoryColor(reg.category)} border-0 shadow-sm px-3 py-1 rounded-full`}>
                    {reg.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-gray-600">{reg.dietaryRequirements || 'None'}</TableCell>
                <TableCell className="text-sm text-gray-600 max-w-xs">
                  <div className="truncate">{reg.additionalMessage || '-'}</div>

                </TableCell>
                <TableCell className="text-sm text-gray-600">
                  {new Date(reg.submittedAt).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Footer Section */}
      <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <p className="text-gray-600">
            Showing <span className="text-[#1a4d5a]">{filteredAndSortedRegistrations.length}</span> of{' '}
            <span className="text-[#1a4d5a]">{registrations.length}</span> registrations
          </p>
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-[#4CAF50] hover:text-[#45a049] transition"
            >
              Clear search
            </button>
          )}
        </div>
      </div>
    </div>
  );
}