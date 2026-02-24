import { useState } from 'react'
import { Search, BookOpen, BookCheck, Plus, Clock } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { StatCard } from '@/components/StatCard'
import { books, borrowedBooks, libraryStats } from '@/data/dummyData'

export function Library() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeTab, setActiveTab] = useState('books') // 'books' or 'borrowed'

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredBorrowed = borrowedBooks.filter((record) =>
    record.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.roll.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.bookTitle.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">কুতুবখানা</h1>
          <p className="text-gray-600">গ্রন্থাগার ব্যবস্থাপনা</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            বই যোগ করুন
          </Button>
          <Button className="flex items-center gap-2">
            <BookCheck className="w-4 h-4" />
            বই ধার দিন
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
        <StatCard
          title="মোট বই"
          value={libraryStats.totalBooks}
          icon={BookOpen}
        />
        <StatCard
          title="মোট কপি"
          value={libraryStats.totalCopies}
          icon={BookOpen}
        />
        <StatCard
          title="ধারকৃত"
          value={libraryStats.borrowedBooks}
          icon={BookCheck}
        />
        <StatCard
          title="উপলব্ধ"
          value={libraryStats.availableBooks}
          icon={BookOpen}
        />
        <StatCard
          title="বিভাগ"
          value={libraryStats.categories}
          icon={BookOpen}
        />
      </div>

      {/* Tabs */}
      <Card>
        <CardContent className="p-0">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('books')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'books'
                  ? 'border-b-2 border-madrasa-deepGreen text-madrasa-deepGreen'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              বইয়ের তালিকা
            </button>
            <button
              onClick={() => setActiveTab('borrowed')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'borrowed'
                  ? 'border-b-2 border-madrasa-deepGreen text-madrasa-deepGreen'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              ধারকৃত বই
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder={
                activeTab === 'books'
                  ? 'বইয়ের নাম, লেখক বা বিভাগ দিয়ে খুঁজুন...'
                  : 'ছাত্রের নাম, রোল বা বইয়ের নাম দিয়ে খুঁজুন...'
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Books Table */}
      {activeTab === 'books' && (
        <Card>
          <CardHeader>
            <CardTitle>বইয়ের তালিকা</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>বইয়ের নাম</TableHead>
                  <TableHead>লেখক</TableHead>
                  <TableHead>বিভাগ</TableHead>
                  <TableHead>ISBN</TableHead>
                  <TableHead>মোট কপি</TableHead>
                  <TableHead>উপলব্ধ</TableHead>
                  <TableHead>ধারকৃত</TableHead>
                  <TableHead>কার্যক্রম</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBooks.map((book) => (
                  <TableRow key={book.id}>
                    <TableCell className="font-medium">{book.title}</TableCell>
                    <TableCell>{book.author}</TableCell>
                    <TableCell>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                        {book.category}
                      </span>
                    </TableCell>
                    <TableCell>{book.isbn}</TableCell>
                    <TableCell>{book.totalCopies}</TableCell>
                    <TableCell>
                      <span className="text-emerald-700 font-semibold">{book.availableCopies}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-gray-700">{book.borrowedCopies}</span>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        বিস্তারিত
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Borrowed Books Table */}
      {activeTab === 'borrowed' && (
        <Card>
          <CardHeader>
            <CardTitle>ধারকৃত বই</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>বইয়ের নাম</TableHead>
                  <TableHead>ছাত্রের নাম</TableHead>
                  <TableHead>রোল</TableHead>
                  <TableHead>ধারের তারিখ</TableHead>
                  <TableHead>ফেরতের তারিখ</TableHead>
                  <TableHead>স্ট্যাটাস</TableHead>
                  <TableHead>কার্যক্রম</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBorrowed.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.bookTitle}</TableCell>
                    <TableCell className="font-medium">{record.studentName}</TableCell>
                    <TableCell>{record.roll}</TableCell>
                    <TableCell>{record.borrowDate}</TableCell>
                    <TableCell>{record.returnDate}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        record.status === 'Borrowed'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {record.status === 'Borrowed' ? 'ধারকৃত' : 'মেয়াদ উত্তীর্ণ'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">
                        ফেরত নিন
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
