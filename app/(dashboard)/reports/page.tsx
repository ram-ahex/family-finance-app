'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Download, FileText, FileSpreadsheet, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { format, subMonths, startOfMonth, endOfMonth } from 'date-fns';
import apiClient from '@/lib/axios';

export default function ReportsPage() {
  const [loading, setLoading] = useState(false);
  const [reportConfig, setReportConfig] = useState({
    type: 'detailed',
    section: 'all',
    startDate: format(startOfMonth(new Date()), 'yyyy-MM-dd'),
    endDate: format(endOfMonth(new Date()), 'yyyy-MM-dd'),
    format: 'pdf',
  });

  const handleConfigChange = (key: string, value: string) => {
    setReportConfig((prev) => ({ ...prev, [key]: value }));
  };

  const setQuickDate = (months: number) => {
    const today = new Date();
    if (months === 0) {
      // Current month
      setReportConfig((prev) => ({
        ...prev,
        startDate: format(startOfMonth(today), 'yyyy-MM-dd'),
        endDate: format(endOfMonth(today), 'yyyy-MM-dd'),
      }));
    } else if (months === -1) {
      // Last month
      const lastMonth = subMonths(today, 1);
      setReportConfig((prev) => ({
        ...prev,
        startDate: format(startOfMonth(lastMonth), 'yyyy-MM-dd'),
        endDate: format(endOfMonth(lastMonth), 'yyyy-MM-dd'),
      }));
    } else {
      // Last X months
      setReportConfig((prev) => ({
        ...prev,
        startDate: format(subMonths(today, Math.abs(months)), 'yyyy-MM-dd'),
        endDate: format(today, 'yyyy-MM-dd'),
      }));
    }
  };

  const generateReport = async () => {
    setLoading(true);
    try {
      // Fetch data based on filters
      const response = await apiClient.get('/api/expenses', {
        params: {
          section: reportConfig.section !== 'all' ? reportConfig.section : undefined,
          startDate: reportConfig.startDate,
          endDate: reportConfig.endDate,
        },
      });

      const expenses = response.data;

      if (reportConfig.format === 'csv') {
        downloadCSV(expenses);
      } else {
        downloadPDF(expenses);
      }

      toast.success('Report generated successfully');
    } catch (error) {
      console.error('Failed to generate report:', error);
      toast.error('Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = (expenses: any[]) => {
    // Create CSV content
    const headers = ['Date', 'Title', 'Amount', 'Category', 'Section', 'Payment Method'];
    const rows = expenses.map((exp) => [
      format(new Date(exp.date), 'yyyy-MM-dd'),
      exp.title,
      exp.amount,
      exp.category,
      exp.section,
      exp.paymentMethod || 'N/A',
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-report-${reportConfig.startDate}-to-${reportConfig.endDate}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const downloadPDF = (expenses: any[]) => {
    // Calculate summary
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const categoryBreakdown = expenses.reduce((acc: any, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
      return acc;
    }, {});

    // Create HTML content for PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>Expense Report</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; }
          h1 { color: #333; border-bottom: 2px solid #333; padding-bottom: 10px; }
          .summary { background: #f5f5f5; padding: 20px; margin: 20px 0; border-radius: 8px; }
          .summary-item { display: flex; justify-content: space-between; margin: 10px 0; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
          th { background-color: #333; color: white; }
          tr:nth-child(even) { background-color: #f9f9f9; }
          .total { font-weight: bold; font-size: 1.2em; }
        </style>
      </head>
      <body>
        <h1>Expense Report</h1>
        <p><strong>Period:</strong> ${format(new Date(reportConfig.startDate), 'MMM dd, yyyy')} - ${format(new Date(reportConfig.endDate), 'MMM dd, yyyy')}</p>
        <p><strong>Section:</strong> ${reportConfig.section === 'all' ? 'All Sections' : reportConfig.section}</p>
        <p><strong>Generated:</strong> ${format(new Date(), 'MMM dd, yyyy HH:mm')}</p>
        
        <div class="summary">
          <h2>Summary</h2>
          <div class="summary-item">
            <span>Total Expenses:</span>
            <span class="total">₹${totalExpenses.toLocaleString()}</span>
          </div>
          <div class="summary-item">
            <span>Number of Transactions:</span>
            <span>${expenses.length}</span>
          </div>
          <div class="summary-item">
            <span>Average Transaction:</span>
            <span>₹${expenses.length > 0 ? Math.round(totalExpenses / expenses.length).toLocaleString() : 0}</span>
          </div>
        </div>

        <h2>Category Breakdown</h2>
        <table>
          <thead>
            <tr>
              <th>Category</th>
              <th>Amount</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            ${Object.entries(categoryBreakdown)
              .map(
                ([category, amount]: [string, any]) => `
              <tr>
                <td>${category}</td>
                <td>₹${amount.toLocaleString()}</td>
                <td>${((amount / totalExpenses) * 100).toFixed(1)}%</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <h2>Detailed Transactions</h2>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th>Section</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            ${expenses
              .map(
                (exp) => `
              <tr>
                <td>${format(new Date(exp.date), 'MMM dd, yyyy')}</td>
                <td>${exp.title}</td>
                <td>${exp.category}</td>
                <td>${exp.section}</td>
                <td>₹${exp.amount.toLocaleString()}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </body>
      </html>
    `;

    // Create a new window and print
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">
          Generate and download customized financial reports
        </p>
      </div>

      {/* Report Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Report Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Quick Date Selection */}
          <div>
            <Label className="mb-2 block">Quick Date Range</Label>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => setQuickDate(0)}>
                This Month
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuickDate(-1)}>
                Last Month
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuickDate(3)}>
                Last 3 Months
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuickDate(6)}>
                Last 6 Months
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuickDate(12)}>
                Last Year
              </Button>
            </div>
          </div>

          {/* Custom Configuration */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="reportType">Report Type</Label>
              <Select
                value={reportConfig.type}
                onValueChange={(value: string) => handleConfigChange('type', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="summary">Summary</SelectItem>
                  <SelectItem value="detailed">Detailed</SelectItem>
                  <SelectItem value="category">By Category</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="section">Section</Label>
              <Select
                value={reportConfig.section}
                onValueChange={(value: string) => handleConfigChange('section', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sections</SelectItem>
                  <SelectItem value="family">Family</SelectItem>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="wife">Wife</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="startDate">Start Date</Label>
              <Input
                id="startDate"
                type="date"
                value={reportConfig.startDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleConfigChange('startDate', e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate">End Date</Label>
              <Input
                id="endDate"
                type="date"
                value={reportConfig.endDate}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  handleConfigChange('endDate', e.target.value)
                }
              />
            </div>
          </div>

          {/* Format Selection */}
          <div>
            <Label className="mb-2 block">Export Format</Label>
            <div className="flex gap-2">
              <Button
                variant={reportConfig.format === 'pdf' ? 'default' : 'outline'}
                onClick={() => handleConfigChange('format', 'pdf')}
              >
                <FileText className="mr-2 h-4 w-4" />
                PDF
              </Button>
              <Button
                variant={reportConfig.format === 'csv' ? 'default' : 'outline'}
                onClick={() => handleConfigChange('format', 'csv')}
              >
                <FileSpreadsheet className="mr-2 h-4 w-4" />
                CSV
              </Button>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex items-center gap-4 pt-4 border-t">
            <Button onClick={generateReport} disabled={loading} size="lg">
              <Download className="mr-2 h-4 w-4" />
              {loading ? 'Generating...' : 'Generate Report'}
            </Button>
            <div className="text-sm text-muted-foreground">
              Report will include data from {format(new Date(reportConfig.startDate), 'MMM dd, yyyy')} to{' '}
              {format(new Date(reportConfig.endDate), 'MMM dd, yyyy')}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Templates */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Monthly Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              Quick monthly overview with key metrics
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuickDate(0);
                setReportConfig((prev) => ({ ...prev, type: 'summary', section: 'all' }));
              }}
            >
              <Calendar className="mr-2 h-4 w-4" />
              Use Template
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Yearly Report</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              Complete yearly financial breakdown
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuickDate(12);
                setReportConfig((prev) => ({ ...prev, type: 'detailed', section: 'all' }));
              }}
            >
              <Calendar className="mr-2 h-4 w-4" />
              Use Template
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Category Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-muted-foreground">
              Detailed spending by category
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuickDate(3);
                setReportConfig((prev) => ({ ...prev, type: 'category', section: 'all' }));
              }}
            >
              <Calendar className="mr-2 h-4 w-4" />
              Use Template
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
