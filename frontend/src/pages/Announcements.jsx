import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { MessageSquarePlus, Plus, Trash2, Send } from 'lucide-react';
import { announcementsAPI } from '../api/announcements';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Spinner } from '../components/ui/Spinner';
import { formatDate } from '../utils/formatDate';

const subjects = ['All', 'Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'Other'];

export default function Announcements() {
  const { user } = useAuth();
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [showPostModal, setShowPostModal] = useState(false);
  const [postForm, setPostForm] = useState({
    title: '',
    content: '',
    subject: 'Mathematics',
  });
  const [isPosting, setIsPosting] = useState(false);

  const fetchAnnouncements = useCallback(() => {
    return announcementsAPI.getAnnouncements(selectedSubject === 'All' ? '' : selectedSubject);
  }, [selectedSubject]);

  const { data, isLoading } = useFetch(fetchAnnouncements);
  const announcements = data?.announcements || [];

  const handlePostChange = (e) => {
    const { name, value } = e.target;
    setPostForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePostSubmit = async (e) => {
    e.preventDefault();

    if (!postForm.title || !postForm.content || !postForm.subject) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsPosting(true);
    try {
      await announcementsAPI.createAnnouncement({
        title: postForm.title,
        content: postForm.content,
        subject: postForm.subject,
      });
      toast.success('Announcement posted successfully!');
      setShowPostModal(false);
      setPostForm({
        title: '',
        content: '',
        subject: 'Mathematics',
      });
      // Refresh announcements
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to post announcement');
    } finally {
      setIsPosting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this announcement?')) return;

    try {
      await announcementsAPI.deleteAnnouncement(id);
      toast.success('Announcement deleted!');
      window.location.reload();
    } catch (error) {
      toast.error('Failed to delete announcement');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-600 text-sm mt-1">Latest updates and news</p>
        </div>
        {(user?.role === 'teacher' || user?.role === 'admin') && (
          <Button
            onClick={() => setShowPostModal(true)}
            className="flex items-center gap-2"
          >
            <Plus size={20} />
            Post Announcement
          </Button>
        )}
      </div>

      {/* Subject Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {subjects.map((subject) => (
          <button
            key={subject}
            onClick={() => setSelectedSubject(subject)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
              selectedSubject === subject
                ? 'bg-primary text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {subject}
          </button>
        ))}
      </div>

      {/* Announcements List */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : announcements.length > 0 ? (
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <Card key={announcement._id} className="hover:shadow-lg transition-shadow">
              <CardBody className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{announcement.title}</h3>
                      <Badge variant="default">{announcement.subject}</Badge>
                    </div>

                    <p className="text-gray-700 text-sm mb-3 whitespace-pre-wrap">
                      {announcement.content}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>Posted by {announcement.postedBy?.name || 'Admin'}</span>
                      <span>{formatDate(announcement.createdAt)}</span>
                    </div>
                  </div>

                  {user?.role === 'admin' && (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDelete(announcement._id)}
                      className="flex-shrink-0"
                    >
                      <Trash2 size={18} />
                    </Button>
                  )}
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardBody className="text-center py-12">
            <MessageSquarePlus size={48} className="mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 text-lg">No announcements yet</p>
          </CardBody>
        </Card>
      )}

      {/* Post Modal */}
      <Modal
        isOpen={showPostModal}
        onClose={() => {
          setShowPostModal(false);
          setPostForm({
            title: '',
            content: '',
            subject: 'Mathematics',
          });
        }}
        title="Post Announcement"
        size="lg"
      >
        <form onSubmit={handlePostSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input
              type="text"
              name="title"
              value={postForm.title}
              onChange={handlePostChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Announcement title"
              disabled={isPosting}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Subject *</label>
            <select
              name="subject"
              value={postForm.subject}
              onChange={handlePostChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isPosting}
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
            <label className="block text-sm font-medium mb-2">Content *</label>
            <textarea
              name="content"
              value={postForm.content}
              onChange={handlePostChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-vertical"
              placeholder="Write your announcement..."
              rows="6"
              disabled={isPosting}
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setShowPostModal(false);
                setPostForm({
                  title: '',
                  content: '',
                  subject: 'Mathematics',
                });
              }}
              disabled={isPosting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isPosting}
              className="flex items-center justify-center gap-2"
            >
              {isPosting && <Spinner size="sm" className="!border-2 !border-white !border-t-blue-500" />}
              <Send size={18} />
              Post
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
