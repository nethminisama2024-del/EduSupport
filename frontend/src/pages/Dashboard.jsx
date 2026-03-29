import { useEffect, useState } from 'react';
import { Film, FileText, MessageSquare, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { progressAPI } from '../api/progress';
import { useAuth } from '../hooks/useAuth';
import { Card, CardBody } from '../components/ui/Card';
import { Spinner } from '../components/ui/Spinner';
import { formatDate } from '../utils/formatDate';

export default function Dashboard() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchProgress();
  }, []);

  const fetchProgress = async () => {
    try {
      const data = await progressAPI.getProgress();
      setProgress(data.progress);
    } catch (error) {
      toast.error('Failed to load progress');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const stats = [
    {
      icon: Film,
      label: 'Videos Watched',
      value: progress?.watchedVideosCount || 0,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: FileText,
      label: 'Notes Downloaded',
      value: progress?.downloadedNotesCount || 0,
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: TrendingUp,
      label: 'Learning Progress',
      value: `${Math.round(((progress?.watchedVideosCount || 0) / 10) * 100)}%`,
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}! 👋</h1>
        <p className="text-blue-100">
          {user?.role === 'teacher'
            ? "You're doing great! Keep engaging with your students."
            : 'You are doing great! Keep learning!'}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="hover:shadow-xl transition-shadow">
              <CardBody className="text-center">
                <div className={`${stat.color} w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <Icon size={32} />
                </div>
                <p className="text-gray-600 text-sm font-medium mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </CardBody>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Videos */}
        <Card>
          <div className="border-b border-gray-200 p-4">
            <h3 className="text-lg font-bold text-gray-900">Recent Videos</h3>
          </div>
          <CardBody>
            {progress?.watchedVideos && progress.watchedVideos.length > 0 ? (
              <div className="space-y-3">
                {progress.watchedVideos.slice(0, 3).map((item) => (
                  <div key={item.videoId._id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-b-0">
                    <Film size={20} className="text-primary mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{item.videoId.title}</p>
                      <p className="text-sm text-gray-500">{formatDate(item.watchedAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No videos watched yet</p>
            )}
          </CardBody>
        </Card>

        {/* Recent Downloads */}
        <Card>
          <div className="border-b border-gray-200 p-4">
            <h3 className="text-lg font-bold text-gray-900">Recent Downloads</h3>
          </div>
          <CardBody>
            {progress?.downloadedNotes && progress.downloadedNotes.length > 0 ? (
              <div className="space-y-3">
                {progress.downloadedNotes.slice(0, 3).map((item) => (
                  <div key={item.noteId._id} className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-b-0">
                    <FileText size={20} className="text-primary mt-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{item.noteId.title}</p>
                      <p className="text-sm text-gray-500">{formatDate(item.downloadedAt)}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No notes downloaded yet</p>
            )}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
