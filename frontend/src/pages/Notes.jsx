import { useCallback, useEffect, useState } from 'react';
import { FileText, Download, Upload, Trash2, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { notesAPI } from '../api/notes';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Spinner } from '../components/ui/Spinner';
import { formatDate } from '../utils/formatDate';

const subjects = ['All', 'Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'Other'];

export default function Notes() {
  const { user } = useAuth();
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    subject: 'Mathematics',
    file: null,
  });
  const [isUploading, setIsUploading] = useState(false);

  const fetchNotes = useCallback(() => {
    return notesAPI.getNotes(selectedSubject === 'All' ? '' : selectedSubject);
  }, [selectedSubject]);

  const { data, error: fetchError, isLoading } = useFetch(fetchNotes);
  const allNotes = data?.notes || [];

  // Filter by search query
  const filteredNotes = allNotes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUploadChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'file') {
      setUploadForm((prev) => ({ ...prev, file: files?.[0] || null }));
    } else {
      setUploadForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();

    if (!uploadForm.title || !uploadForm.subject || !uploadForm.file) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append('title', uploadForm.title);
      formData.append('subject', uploadForm.subject);
      formData.append('file', uploadForm.file);

      await notesAPI.uploadNote(formData);
      toast.success('Note uploaded successfully!');
      setShowUploadModal(false);
      setUploadForm({
        title: '',
        subject: 'Mathematics',
        file: null,
      });
      // Refresh notes
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleDownload = async (note) => {
    try {
      const blob = await notesAPI.downloadNote(note._id);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${note.title}.${note.fileType}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success('Note downloaded!');
    } catch (error) {
      toast.error('Failed to download note');
    }
  };

  const handleDeleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await notesAPI.deleteNote(id);
        toast.success('Note deleted successfully!');
        window.location.reload();
      } catch (error) {
        toast.error('Failed to delete note');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl font-bold text-gray-900">Study Notes</h1>
        {user?.role === 'teacher' && (
          <Button onClick={() => setShowUploadModal(true)} className="flex items-center gap-2">
            <Upload size={20} />
            Upload Note
          </Button>
        )}
      </div>

      {/* Search and Filter */}
      <div className="flex gap-4 flex-wrap">
        {/* Search */}
        <div className="flex-1 min-w-64">
          <div className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Subject Filter */}
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {subjects.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </div>

      {/* Notes List */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : filteredNotes.length > 0 ? (
        <div className="space-y-3">
          {filteredNotes.map((note) => (
            <Card key={note._id} className="hover:shadow-lg transition-shadow">
              <CardBody>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <FileText size={32} className="text-primary flex-shrink-0 mt-1" />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 line-clamp-2">{note.title}</h3>
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <Badge variant="default">{note.subject}</Badge>
                        <span className="text-sm text-gray-500">{note.fileType.toUpperCase()}</span>
                        {note.uploadedBy && (
                          <span className="text-sm text-gray-600">by {note.uploadedBy.name}</span>
                        )}
                        <span className="text-sm text-gray-500">{formatDate(note.createdAt)}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">
                        Downloaded {note.downloads} times
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button
                      size="sm"
                      onClick={() => handleDownload(note)}
                      className="flex items-center gap-2"
                    >
                      <Download size={18} />
                      <span className="hidden sm:inline">Download</span>
                    </Button>
                    {user?.role === 'teacher' && (
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => handleDeleteNote(note._id)}
                      >
                        <Trash2 size={18} />
                      </Button>
                    )}
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardBody className="text-center py-12">
            <p className="text-gray-500 text-lg">No notes found</p>
          </CardBody>
        </Card>
      )}

      {/* Upload Modal */}
      <Modal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} title="Upload Note">
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Note Title *</label>
            <input
              type="text"
              name="title"
              value={uploadForm.title}
              onChange={handleUploadChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Chapter 5 - Introduction to Biology"
              disabled={isUploading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Subject *</label>
            <select
              name="subject"
              value={uploadForm.subject}
              onChange={handleUploadChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isUploading}
            >
              <option value="Mathematics">Mathematics</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
              <option value="History">History</option>
              <option value="Geography">Geography</option>
              <option value="ICT">ICT</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Select PDF or Document *
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
              <input
                type="file"
                name="file"
                onChange={handleUploadChange}
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
                id="file-input"
                disabled={isUploading}
              />
              <label htmlFor="file-input" className="cursor-pointer block">
                <FileText size={40} className="mx-auto mb-2 text-gray-400" />
                <p className="text-sm font-medium text-gray-700">
                  {uploadForm.file ? uploadForm.file.name : 'Click to upload or drag and drop'}
                </p>
                <p className="text-xs text-gray-500 mt-1">PDF, DOC, DOCX or TXT</p>
              </label>
            </div>
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => setShowUploadModal(false)}
              disabled={isUploading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isUploading}
              className="flex items-center justify-center gap-2"
            >
              {isUploading && <Spinner size="sm" className="!border-2 !border-white !border-t-blue-500" />}
              Upload
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
