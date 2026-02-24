import { useState } from 'react'
import { Search, Calendar, CheckCircle, XCircle, Clock, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { StatCard } from '@/components/StatCard'
import { dailyAttendance, attendanceSummary, monthlyAttendance } from '@/data/dummyData'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function Attendance() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredAttendance = dailyAttendance.filter((record) => {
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
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">হাজিরা</h1>
          <p className="text-sm sm:text-base text-gray-600">দৈনিক হাজিরা ব্যবস্থাপনা</p>
        </div>
        <Button className="flex items-center gap-2 w-full sm:w-auto justify-center">
          <Plus className="w-4 h-4" />
          হাজিরা নিন
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <StatCard
          title="আজকের তারিখ"
          value={attendanceSummary.date}
          icon={Calendar}
        />
        <StatCard
          title="উপস্থিত"
          value={attendanceSummary.present}
          icon={CheckCircle}
          trend={`${attendanceSummary.percentage}%`}
        />
        <StatCard
          title="অনুপস্থিত"
          value={attendanceSummary.absent}
          icon={XCircle}
        />
        <StatCard
          title="বিলম্বিত"
          value={attendanceSummary.late}
          icon={Clock}
        />
      </div>

      {/* Monthly Attendance Chart */}
      <Card>
        <CardHeader>
          <CardTitle>মাসিক হাজিরা রিপোর্ট</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyAttendance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="percentage" stroke="#064e3b" strokeWidth={2} name="হাজিরা %" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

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
                variant={filterStatus === 'present' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('present')}
              >
                উপস্থিত
              </Button>
              <Button
                variant={filterStatus === 'absent' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('absent')}
              >
                অনুপস্থিত
              </Button>
              <Button
                variant={filterStatus === 'late' ? 'default' : 'outline'}
                onClick={() => setFilterStatus('late')}
              >
                বিলম্বিত
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Attendance Table */}
      <Card>
        <CardHeader>
          <CardTitle>আজকের হাজিরা ({attendanceSummary.date})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>রোল</TableHead>
                <TableHead>নাম</TableHead>
                <TableHead>জামাত</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>সময়</TableHead>
                <TableHead>কার্যক্রম</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAttendance.map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="font-medium">{record.roll}</TableCell>
                  <TableCell className="font-medium">{record.name}</TableCell>
                  <TableCell>{record.jamat}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      record.status === 'Present'
                        ? 'bg-emerald-100 text-emerald-700'
                        : record.status === 'Absent'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {record.status === 'Present' ? 'উপস্থিত' : record.status === 'Absent' ? 'অনুপস্থিত' : 'বিলম্বিত'}
                    </span>
                  </TableCell>
                  <TableCell>{record.time}</TableCell>
                  <TableCell>
                    <Button variant="outline" size="sm">
                      সম্পাদনা
                    </Button>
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
