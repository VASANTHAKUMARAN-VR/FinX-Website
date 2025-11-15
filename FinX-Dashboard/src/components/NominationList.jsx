import { useState } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Search, Award, Download } from 'lucide-react';
import { exportNominationsToCSV } from '../utils/exportData';
import { toast } from 'sonner@2.0.3';


export default function NominationList({ nominations }) {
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
    if (nominations.length === 0) {
      toast.error('No nomination data to download');
      return;
    }
    exportNominationsToCSV(filteredAndSortedNominations);
    toast.success('Nominations downloaded successfully');
  };

  const filteredAndSortedNominations = nominations
    .filter((nom) => {
      const s = searchTerm.toLowerCase();
      return (
        nom.name?.toLowerCase().includes(s) ||
        nom.organizationName?.toLowerCase().includes(s) ||
        nom.email?.toLowerCase().includes(s) ||
        nom.awardCategory?.toLowerCase().includes(s)
      );
    })
    .sort((a, b) => {
      const aVal = a[sortField] ?? '';
      const bVal = b[sortField] ?? '';
      return sortDirection === 'asc'
        ? aVal > bVal ? 1 : -1
        : aVal < bVal ? 1 : -1;
    });

  const getCategoryColor = () =>
    'bg-[#FFC107] text-[#0a2540] hover:bg-[#FFD54F]';

  if (nominations.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#FFC107]/10 mb-4">
          <Award className="h-8 w-8 text-[#FFC107]" />
        </div>
        <p className="text-gray-500">No nominations found</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border-t-4 border-t-[#FFC107] overflow-hidden">

      {/* Header */}
      <div className="p-6 bg-gradient-to-r from-white to-gray-50">
        <div className="flex items-start gap-3 mb-2">
          <div className="p-2 bg-[#FFC107]/10 rounded-lg">
            <Award className="h-5 w-5 text-[#FFC107]" />
          </div>
          <div>
            <h3 className="text-[#1a4d5a] mb-1">Award Nominations</h3>
            <p className="text-gray-600 text-sm">
              All nomination entries submitted for the FinX Awards 2026
            </p>
          </div>
        </div>
      </div>

      {/* Search + Download */}
      <div className="px-6 py-4 bg-gray-50/50 border-y border-gray-100">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Search by name, organization, email, or award category..."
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

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#0a2540] hover:bg-[#0a2540] border-0">
              {['name', 'organizationName', 'email', 'mobile', 'awardCategory', 'achievements', 'submittedAt'].map((field, index) => (
                <TableHead
                  key={field}
                  onClick={() => handleSort(field)}
                  className="cursor-pointer text-white border-0 hover:bg-[#1a3a52] transition"
                >
                  {['Name', 'Organization', 'Email', 'Mobile', 'Award Category', 'Description', 'Submitted'][index]}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
  {filteredAndSortedNominations.map((nom, index) => (
    <TableRow
      key={nom.id}
      className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
    >
      <TableCell className="text-[#1a4d5a]">{nom.name}</TableCell>
      <TableCell>{nom.organizationName}</TableCell>
      <TableCell className="text-sm text-gray-600">{nom.email}</TableCell>
      <TableCell>{nom.mobile}</TableCell>
      <TableCell>
        <Badge className="bg-[#FFC107] text-[#0a2540] border-0 shadow-sm px-3 py-1 rounded-full">
          {nom.awardCategory}
        </Badge>
      </TableCell>
      <TableCell className="text-sm text-gray-600 max-w-md line-clamp-2">
        {nom.achievements}
      </TableCell>
      <TableCell className="text-sm text-gray-600">
        {nom.submittedAt
          ? new Date(nom.submittedAt).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : '-'}
      </TableCell>
    </TableRow>
  ))}
</TableBody>

        </Table>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <p className="text-gray-600">
            Showing <span className="text-[#1a4d5a]">{filteredAndSortedNominations.length}</span> of{' '}
            <span className="text-[#1a4d5a]">{nominations.length}</span> nominations
          </p>
          {searchTerm && (
            <button onClick={() => setSearchTerm('')} className="text-[#4CAF50] hover:text-[#45a049] transition">
              Clear search
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
