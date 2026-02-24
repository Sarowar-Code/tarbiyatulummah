import { useState } from 'react'
import { Search, DollarSign, CheckCircle, Clock, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { StatCard } from '@/components/StatCard'
import { feeRecords, feeSummary } from '@/data/dummyData'

export function FeeCollection() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredRecords = feeRecords.filter((record) => {
    const matchesSearch =
      record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.roll.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.jamat.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = filterStatus === 'all' || record.status.toLowerCase() === filterStatus.toLowerCase()
    
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">ফি আদায়</h1>
          <p className="text-sm sm:text-base text-gray-600">ফি সংগ্রহ ও বকেয়া ব্যবস্থাপনা</p>
        </div>
        <Button className="flex items-center gap-2 w-full sm:w-auto justify-center">
          <Plus className="w-4 h-4" />
          নতুন ফি যোগ করুন
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <StatCard
          title="মোট সংগ্রহ"
          value={`৳${feeSummary.totalCollected.toLocaleString('bn-BD')}`}
          icon={DollarSign}
          trend="এই মাস"
        />
        <StatCard
          title="বকেয়া"
          value={`৳${feeSummary.totalPending.toLocaleString('bn-BD')}`}
          icon={Clock}
          trend={`${feeSummary.pendingStudents} জন ছাত্র`}
        />
        <StatCard
          title="পরিশোধিত"
          value={feeSummary.paidStudents}
          icon={CheckCircle}
          trend={`${Math.round((feeSummary.paidStudents / feeSummary.totalStudents) * 100)}%`}
        />
        <StatCard
          title="মোট ছাত্র"
          value={feeSummary.totalStudents}
          icon={DollarSign}
        />
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="ছাত্রের নাম, রোল বা জামাত দিয়ে খুঁজুন..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filterStatus === 'all' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('all')}
              >
                সব
              </Button>
              <Button
                variant={filterStatus === 'paid' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('paid')}
              >
                পরিশোধিত
              </Button>
              <Button
                variant={filterStatus === 'pending' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('pending')}
              >
                বকেয়া
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fee Records Table */}
      <Card>
        <CardHeader>
          <CardTitle>ফি রেকর্ড</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>রোল</TableHead>
                <TableHead>নাম</TableHead>
                <TableHead>জামাত</TableHead>
                <TableHead>মাস</TableHead>
                <TableHead>পরিমাণ</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>পরিশোধের তারিখ</TableHead>
                <TableHead>পদ্ধতি</TableHead>
                <TableHead>কার্যক্রম</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{record.roll}</TableCell>
                  <TableCell className="font-medium">{record.name}</TableCell>
                  <TableCell>{record.jamat}</TableCell>
                  <TableCell>{record.month}</TableCell>
                  <TableCell className="font-semibold">৳{record.amount.toLocaleString('bn-BD')}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      record.status === 'Paid'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {record.status === 'Paid' ? 'পরিশোধিত' : 'বকেয়া'}
                    </span>
                  </TableCell>
                  <TableCell>{record.paymentDate}</TableCell>
                  <TableCell>{record.method}</TableCell>
                  <TableCell>
                    {record.status === 'Pending' && (
                      <Button variant="outline" size="sm">
                        গ্রহণ করুন
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
