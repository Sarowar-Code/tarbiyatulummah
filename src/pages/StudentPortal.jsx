import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Button } from '@/components/ui/Button'
import { currentStudent, studentAcademicRecords, attendanceData, feesData, sabaqDiary } from '@/data/dummyData'
import { Calendar, BookOpen, DollarSign, TrendingUp } from 'lucide-react'

// Simple calendar component
function AttendanceCalendar() {
  const today = new Date()
  const currentMonth = today.getMonth()
  const currentYear = today.getFullYear()
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()

  const getDateString = (day) => {
    const date = new Date(currentYear, currentMonth, day)
    return date.toISOString().split('T')[0]
  }

  const isPresent = (day) => {
    const dateStr = getDateString(day)
    return attendanceData.present.includes(dateStr)
  }

  const isAbsent = (day) => {
    const dateStr = getDateString(day)
    return attendanceData.absent.includes(dateStr)
  }

  const days = []
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    days.push(day)
  }

  return (
    <div className="grid grid-cols-7 gap-1 sm:gap-2">
      {['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহ', 'শুক্র', 'শনি'].map((day) => (
        <div key={day} className="text-center text-xs sm:text-sm font-semibold text-gray-600 py-1 sm:py-2">
          {day}
        </div>
      ))}
      {days.map((day, idx) => {
        if (day === null) {
          return <div key={idx} />
        }
        const present = isPresent(day)
        const absent = isAbsent(day)
        return (
          <div
            key={day}
            className={`aspect-square flex items-center justify-center rounded text-xs sm:text-sm ${
              absent
                ? 'bg-red-100 text-red-700'
                : present
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            {day}
          </div>
        )
      })}
    </div>
  )
}

export function StudentPortal() {
  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Welcome Section */}
      <Card className="bg-gradient-to-r from-madrasa-deepGreen to-emerald-600 text-white">
        <CardContent className="p-4 sm:p-6">
          <h1 className="text-xl sm:text-2xl font-bold mb-2">আসসালামু আলাইকুম, {currentStudent.name}</h1>
          <p className="text-sm sm:text-base text-emerald-100 break-words">রোল: {currentStudent.roll} | জামাত: {currentStudent.jamat}</p>
        </CardContent>
      </Card>

      {/* Progress Card */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">সামগ্রিক অগ্রগতি</h3>
              <TrendingUp className="w-5 h-5 text-madrasa-deepGreen" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>অগ্রগতি</span>
                <span className="font-semibold">{currentStudent.overallProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-madrasa-deepGreen h-2 rounded-full"
                  style={{ width: `${currentStudent.overallProgress}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">হাজিরা</h3>
              <Calendar className="w-5 h-5 text-madrasa-deepGreen" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">
              {attendanceData.present.length}
            </div>
            <p className="text-sm text-gray-600 mt-1">এই মাসে উপস্থিত</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">পরীক্ষার ফলাফল</h3>
              <BookOpen className="w-5 h-5 text-madrasa-deepGreen" />
            </div>
            <div className="text-xl sm:text-2xl font-bold text-gray-900">
              {studentAcademicRecords.length}
            </div>
            <p className="text-sm text-gray-600 mt-1">পরীক্ষা সম্পন্ন</p>
          </CardContent>
        </Card>
      </div>

      {/* Academic Records */}
      <Card>
        <CardHeader>
          <CardTitle>শিক্ষাগত রেকর্ড</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>পরীক্ষার নাম</TableHead>
                <TableHead>বিষয়</TableHead>
                <TableHead>প্রাপ্ত নম্বর</TableHead>
                <TableHead>মোট নম্বর</TableHead>
                <TableHead>তারিখ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentAcademicRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{record.examName}</TableCell>
                  <TableCell>{record.subject}</TableCell>
                  <TableCell className="font-semibold">{record.marks}</TableCell>
                  <TableCell>{record.totalMarks}</TableCell>
                  <TableCell>{record.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Attendance Calendar */}
      <Card>
        <CardHeader>
          <CardTitle>হাজিরা ক্যালেন্ডার</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-emerald-100 rounded"></div>
              <span className="text-sm text-gray-600">উপস্থিত</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-100 rounded"></div>
              <span className="text-sm text-gray-600">অনুপস্থিত</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-100 rounded"></div>
              <span className="text-sm text-gray-600">ভবিষ্যত</span>
            </div>
          </div>
          <AttendanceCalendar />
        </CardContent>
      </Card>

      {/* Fees Section */}
      <Card>
        <CardHeader>
          <CardTitle>ফি/বকেয়া</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-emerald-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">পরিশোধিত</p>
              <p className="text-2xl font-bold text-emerald-700">৳{feesData.paid.toLocaleString('bn-BD')}</p>
            </div>
            <div className="p-4 bg-red-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">বকেয়া</p>
              <p className="text-2xl font-bold text-red-700">৳{feesData.pending.toLocaleString('bn-BD')}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg flex items-center">
              <Button className="w-full">এখনই পরিশোধ করুন</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sabaq Diary */}
      <Card>
        <CardHeader>
          <CardTitle>দৈনিক হিফজ/সাবাক ডায়েরি</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">আজকের সাবাক</h4>
              <p className="text-gray-700">{sabaqDiary.ajkerSabaq.surah}</p>
              <p className="text-sm text-gray-600">{sabaqDiary.ajkerSabaq.ayah}</p>
              <span className="inline-block mt-2 px-2 py-1 bg-emerald-100 text-emerald-700 rounded text-xs">
                {sabaqDiary.ajkerSabaq.status}
              </span>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">আমুখতা</h4>
              <p className="text-gray-700">{sabaqDiary.amukhta.surah}</p>
              <p className="text-sm text-gray-600">{sabaqDiary.amukhta.ayah}</p>
              <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                {sabaqDiary.amukhta.status}
              </span>
            </div>
            <div className="p-4 border border-gray-200 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">পেছ</h4>
              <p className="text-gray-700">{sabaqDiary.peche.surah}</p>
              <p className="text-sm text-gray-600">{sabaqDiary.peche.ayah}</p>
              <span className="inline-block mt-2 px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                {sabaqDiary.peche.status}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
