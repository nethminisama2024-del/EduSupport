import { useCallback, useEffect, useState } from 'react';
import { Play, Clock, User, Upload, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { videoAPI } from '../api/videos';
import { useAuth } from '../hooks/useAuth';
import { useFetch } from '../hooks/useFetch';
import { Card, CardBody } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Spinner } from '../components/ui/Spinner';
import { formatDuration } from '../utils/formatDate';

const subjects = ['All', 'Mathematics', 'Science', 'English', 'History', 'Geography', 'ICT', 'Other'];
const videoThumbnails = {
  Mathematics: '🔢',
  Science: '🔬',
  English: '📚',
  History: '🏛️',
  Geography: '🌍',
  ICT: '💻',
  Other: '📺',
};

export default function Videos() {
  const { user } = useAuth();
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    subject: 'Mathematics',
    videoUrl: '',
    duration: '',
  });
  const [isUploading, setIsUploading] = useState(false);

  const fetchVideos = useCallback(() => {
    return videoAPI.getVideos(selectedSubject === 'All' ? '' : selectedSubject);
  }, [selectedSubject]);

  const { data, error: fetchError, isLoading } = useFetch(fetchVideos);
  const videos = data?.videos || [];

  const handleUploadChange = (e) => {
    const { name, value } = e.target;
    setUploadForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();

    if (!uploadForm.title || !uploadForm.subject || !uploadForm.videoUrl) {
      toast.error('Please fill in required fields');
      return;
    }

    setIsUploading(true);
    try {
      await videoAPI.createVideo({
        ...uploadForm,
        duration: parseInt(uploadForm.duration) || 0,
      });
      toast.success('Video uploaded successfully!');
      setShowUploadModal(false);
      setUploadForm({
        title: '',
        description: '',
        subject: 'Mathematics',
        videoUrl: '',
        duration: '',
      });
      // Refresh videos
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleWatch = async (video) => {
    try {
      await videoAPI.markAsWatched(video._id);
      setSelectedVideo(video);
    } catch (error) {
      toast.error('Failed to mark as watched');
    }
  };

  const handleDeleteVideo = async (id) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      try {
        await videoAPI.deleteVideo(id);
        toast.success('Video deleted successfully!');
        window.location.reload();
      } catch (error) {
        toast.error('Failed to delete video');
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h1 className="text-2xl font-bold text-gray-900">Educational Videos</h1>
        {user?.role === 'teacher' && (
          <Button onClick={() => setShowUploadModal(true)} className="flex items-center gap-2">
            <Upload size={20} />
            Upload Video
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

      {/* Videos Grid */}
      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner size="lg" />
        </div>
      ) : videos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card key={video._id} className="overflow-hidden hover:shadow-xl transition-shadow">
              {/* Thumbnail */}
              <div className="bg-gradient-to-br from-primary to-blue-600 h-40 flex items-center justify-center text-6xl relative overflow-hidden">
                {videoThumbnails[video.subject] || '📺'}
                {video.thumbnail && (
                  <img src={video.thumbnail} alt={video.title} className="absolute inset-0 w-full h-full object-cover" />
                )}
                <button
                  onClick={() => handleWatch(video)}
                  className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 flex items-center justify-center transition-all"
                >
                  <Play size={48} className="text-white opacity-0 hover:opacity-100 transition-opacity" fill="currentColor" />
                </button>
              </div>

              <CardBody className="space-y-3">
                <h3 className="font-bold text-lg text-gray-900 line-clamp-2">{video.title}</h3>

                <div className="flex items-center gap-2">
                  <Badge variant="default">{video.subject}</Badge>
                  {video.duration > 0 && (
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Clock size={14} />
                      {formatDuration(video.duration)}
                    </div>
                  )}
                </div>

                {video.teacher && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <User size={16} />
                    {video.teacher.name}
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm text-gray-500 pt-2 border-t border-gray-100">
                  <Play size={14} />
                  {video.views} views
                </div>

                <div className="flex gap-2 pt-2">
                  <Button size="sm" onClick={() => handleWatch(video)} className="flex-1">
                    <Play size={16} />
                    Watch
                  </Button>
                  {user?.role === 'teacher' && (
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => handleDeleteVideo(video._id)}
                    >
                      <Trash2 size={16} />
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
            <p className="text-gray-500 text-lg">No videos found</p>
          </CardBody>
        </Card>
      )}

      {/* Video Player Modal */}
      <Modal
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
        title={selectedVideo?.title || 'Video Player'}
        size="lg"
      >
        <div className="space-y-4">
          <video
            src={selectedVideo?.videoUrl}
            controls
            className="w-full bg-black rounded-lg"
            style={{ maxHeight: '500px' }}
          >
            Your browser does not support the video tag.
          </video>
          {selectedVideo?.description && (
            <div>
              <h3 className="font-bold mb-2">Description</h3>
              <p className="text-gray-600">{selectedVideo.description}</p>
            </div>
          )}
        </div>
      </Modal>

      {/* Upload Modal */}
      <Modal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} title="Upload Video">
        <form onSubmit={handleUploadSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Title *</label>
            <input
              type="text"
              name="title"
              value={uploadForm.title}
              onChange={handleUploadChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Video title"
              disabled={isUploading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              name="description"
              value={uploadForm.description}
              onChange={handleUploadChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Video description"
              rows="3"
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
            <label className="block text-sm font-medium mb-2">Video URL *</label>
            <input
              type="url"
              name="videoUrl"
              value={uploadForm.videoUrl}
              onChange={handleUploadChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="https://..."
              disabled={isUploading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Duration (seconds)</label>
            <input
              type="number"
              name="duration"
              value={uploadForm.duration}
              onChange={handleUploadChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="0"
              disabled={isUploading}
            />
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
