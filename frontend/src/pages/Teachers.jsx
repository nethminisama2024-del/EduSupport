import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, MapPin, Clock, Send } from 'lucide-react';
import { teachersAPI } from '../api/teachers';
import { useFetch } from '../hooks/useFetch';
import { Card, CardBody } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Avatar } from '../components/ui/Avatar';
import { Spinner } from '../components/ui/Spinner';

export default function Teachers() {
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [isSending, setIsSending] = useState(false);

  const fetchTeachers = useCallback(() => {
    return teachersAPI.getTeachers();
  }, []);

  const { data, isLoading } = useFetch(fetchTeachers);
  const teachers = data?.teachers || [];

  const handleOpenMessage = (teacher) => {
    setSelectedTeacher(teacher);
    setShowMessageModal(true);
  };

  const handleSendMessage = async () => {
    if (!messageText.trim()) {
      toast.error('Message cannot be empty');
      return;
    }

    if (!selectedTeacher) return;

    setIsSending(true);
    try {
      await teachersAPI.sendMessage(selectedTeacher._id, {
        message: messageText,
        subject: 'Student Message',
      });
      toast.success('Message sent successfully!');
      setMessageText('');
      setShowMessageModal(false);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Meet Your Teachers</h1>
        <p className="text-gray-600 mt-1">
          Connect with your teachers and ask for guidance
        </p>
      </div>

      {/* Teachers Grid */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : teachers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher) => (
            <Card key={teacher._id} className="hover:shadow-xl transition-shadow overflow-hidden">
              {/* Avatar Section */}
              <div className="bg-gradient-to-br from-primary to-blue-600 h-32 flex items-center justify-center relative">
                <Avatar
                  name={teacher.userId.name}
                  size="lg"
                  className="w-20 h-20 text-xl"
                />
              </div>

              <CardBody className="space-y-4">
                <div className="text-center">
                  <h3 className="text-lg font-bold text-gray-900">{teacher.userId.name}</h3>
                  <p className="text-primary font-medium text-sm">{teacher.subject}</p>
                </div>

                {teacher.bio && (
                  <p className="text-sm text-gray-600 text-center line-clamp-2">
                    {teacher.bio}
                  </p>
                )}

                <div className="space-y-2 border-t border-gray-200 pt-4">
                  {teacher.email && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail size={16} />
                      <a
                        href={`mailto:${teacher.email}`}
                        className="hover:text-primary hover:underline"
                      >
                        {teacher.email}
                      </a>
                    </div>
                  )}

                  {teacher.phone && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin size={16} />
                      {teacher.phone}
                    </div>
                  )}

                  {teacher.officeHours && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock size={16} />
                      {teacher.officeHours}
                    </div>
                  )}
                </div>

                <Button
                  onClick={() => handleOpenMessage(teacher)}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <Send size={18} />
                  Send Message
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardBody className="text-center py-12">
            <p className="text-gray-500 text-lg">No teachers found</p>
          </CardBody>
        </Card>
      )}

      {/* Message Modal */}
      <Modal
        isOpen={showMessageModal}
        onClose={() => {
          setShowMessageModal(false);
          setMessageText('');
        }}
        title={`Message to ${selectedTeacher?.userId.name || 'Teacher'}`}
        size="md"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-sm font-medium mb-2">Your Message *</label>
            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Type your message here..."
              rows="5"
              disabled={isSending}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none disabled:bg-gray-50"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setShowMessageModal(false);
                setMessageText('');
              }}
              disabled={isSending}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSending}
              className="flex items-center justify-center gap-2"
            >
              {isSending && <Spinner size="sm" className="!border-2 !border-white !border-t-blue-500" />}
              Send Message
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
