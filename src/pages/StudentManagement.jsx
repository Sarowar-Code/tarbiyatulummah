import { useState } from 'react'
import { Search, Plus } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Dialog, DialogTrigger, DialogContent, DialogFooter } from '@/components/ui/Dialog'
import { Label } from '@/components/ui/Input'
import { students } from '@/data/dummyData'

export function StudentManagement() {
  const [searchTerm, setSearchTerm] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [formStep, setFormStep] = useState(1)

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.roll.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.jamat.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">ছাত্র তালিকা</h1>
          <p className="text-sm sm:text-base text-gray-600">সকল ছাত্রের তথ্য দেখুন এবং পরিচালনা করুন</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger>
            <Button className="flex items-center gap-2 w-full sm:w-auto justify-center">
              <Plus className="w-4 h-4" />
              ছাত্র যোগ করুন
            </Button>
          </DialogTrigger>
          <DialogContent title="নতুন ছাত্র যোগ করুন">
            <div className="space-y-6">
              {/* Step Indicator */}
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  formStep >= 1 ? 'bg-madrasa-deepGreen text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  1
                </div>
                <div className={`h-1 w-12 ${
                  formStep >= 2 ? 'bg-madrasa-deepGreen' : 'bg-gray-200'
                }`} />
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  formStep >= 2 ? 'bg-madrasa-deepGreen text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  2
                </div>
              </div>

              {formStep === 1 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold mb-4">ব্যক্তিগত তথ্য</h3>
                  <div>
                    <Label>নাম (বাংলা)</Label>
                    <Input placeholder="ছাত্রের নাম" />
                  </div>
                  <div>
                    <Label>রোল নম্বর</Label>
                    <Input placeholder="M-2024-XXX" />
                  </div>
                  <div>
                    <Label>জামাত</Label>
                    <Input placeholder="হিফজ ১" />
                  </div>
                  <div>
                    <Label>স্ট্যাটাস</Label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-madrasa-deepGreen">
                      <option>আবাসিক</option>
                      <option>অনাবাসিক</option>
                    </select>
                  </div>
                </div>
              )}

              {formStep === 2 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold mb-4">অভিভাবকের তথ্য</h3>
                  <div>
                    <Label>অভিভাবকের নাম</Label>
                    <Input placeholder="অভিভাবকের নাম" />
                  </div>
                  <div>
                    <Label>মোবাইল নম্বর</Label>
                    <Input placeholder="01XXXXXXXXX" />
                  </div>
                  <div>
                    <Label>ঠিকানা</Label>
                    <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-madrasa-deepGreen" rows="3" />
                  </div>
                </div>
              )}

              <DialogFooter>
                {formStep === 1 ? (
                  <Button onClick={() => setFormStep(2)}>পরবর্তী</Button>
                ) : (
                  <>
                    <Button variant="outline" onClick={() => setFormStep(1)}>পূর্ববর্তী</Button>
                    <Button onClick={() => {
                      setIsDialogOpen(false)
                      setFormStep(1)
                    }}>সংরক্ষণ করুন</Button>
                  </>
                )}
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="ছাত্রের নাম, রোল বা জামাত দিয়ে খুঁজুন..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <CardHeader>
          <CardTitle>ছাত্র তালিকা ({filteredStudents.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>রোল</TableHead>
                <TableHead>নাম</TableHead>
                <TableHead>জামাত</TableHead>
                <TableHead>স্ট্যাটাস</TableHead>
                <TableHead>অভিভাবক</TableHead>
                <TableHead>যোগাযোগ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStudents.map((student) => (
                <TableRow key={student.id}>
                  <TableCell className="font-medium">{student.roll}</TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.jamat}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      student.status === 'Residential'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {student.status === 'Residential' ? 'আবাসিক' : 'অনাবাসিক'}
                    </span>
                  </TableCell>
                  <TableCell>{student.guardianName}</TableCell>
                  <TableCell>{student.guardianPhone}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
