import { Users, GraduationCap, Calendar, DollarSign } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { StatCard } from '@/components/StatCard'
import { dashboardStats, recentAdmissions, monthlyData } from '@/data/dummyData'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export function AdminDashboard() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">ড্যাশবোর্ড</h1>
        <p className="text-sm sm:text-base text-gray-600">মাদ্রাসা ব্যবস্থাপনার সারসংক্ষেপ</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <StatCard
          title="মোট ছাত্র"
          value={dashboardStats.totalStudents}
          icon={Users}
        />
        <StatCard
          title="মোট শিক্ষক"
          value={dashboardStats.totalTeachers}
          icon={GraduationCap}
        />
        <StatCard
          title="আজকের হাজিরা"
          value={`${dashboardStats.todayAttendance}%`}
          icon={Calendar}
          trend="+৫% গতকালের তুলনায়"
        />
        <StatCard
          title="মাসিক সংগ্রহ"
          value={`৳${dashboardStats.monthlyCollection.toLocaleString('bn-BD')}`}
          icon={DollarSign}
        />
      </div>

      {/* Chart */}
      <Card>
        <CardHeader>
          <CardTitle>মাসিক আয় বনাম ব্যয়</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="income" fill="#064e3b" name="আয়" />
              <Bar dataKey="expense" fill="#ef4444" name="ব্যয়" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Admissions Table */}
      <Card>
        <CardHeader>
          <CardTitle>সাম্প্রতিক ভর্তি</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>রোল</TableHead>
                <TableHead>নাম</TableHead>
                <TableHead>জামাত</TableHead>
                <TableHead>ভর্তির তারিখ</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentAdmissions.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>{student.roll}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.jamat}</TableCell>
                  <TableCell>{student.admissionDate}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      student.status === 'Residential'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {student.status === 'Residential' ? 'আবাসিক' : 'অনাবাসিক'}
                    </span>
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
