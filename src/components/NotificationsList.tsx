import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bell, Heart, MessageCircle, Video, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner@2.0.3';

interface NotificationsListProps {
  user: any;
}

export function NotificationsList({ user }: NotificationsListProps) {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    // Add demo notifications first
    const demoNotifications = [
      {
        id: 'demo1',
        type: 'match',
        message: 'New match! You and Sarah liked each other',
        timestamp: new Date().toISOString(),
        read: false,
      },
      {
        id: 'demo2',
        type: 'message',
        message: 'You have a new message',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        read: false,
      },
      {
        id: 'demo3',
        type: 'survey',
        message: 'New video survey available! Update your profile',
        timestamp: new Date(Date.now() - 86400000).toISOString(),
        read: false,
      },
    ];

    setNotifications(demoNotifications);
    setLoading(false);

    // Try to fetch from server
    try {
      if (!user?.accessToken) return;

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/notifications`,
        {
          headers: {
            'Authorization': `Bearer ${user.accessToken}`,
          },
        }
      );

      if (!response.ok) {
        console.log('Could not fetch notifications from server');
        return;
      }

      const data = await response.json();

      if (data.error) {
        console.log('Notification fetch error:', data.error);
        return;
      }

      // Merge with server data if it's an array
      if (Array.isArray(data)) {
        setNotifications([...demoNotifications, ...data]);
      }
    } catch (error) {
      console.log('Failed to fetch notifications:', error);
      // Continue with demo notifications
    }
  };

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/notifications/read`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({ notificationId }),
        }
      );

      setNotifications(notifications.map(n =>
        n.id === notificationId ? { ...n, read: true } : n
      ));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'match':
        return <Heart className="w-5 h-5 text-pink-400 fill-pink-400" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-blue-400" />;
      case 'survey':
        return <Video className="w-5 h-5 text-purple-400" />;
      default:
        return <Bell className="w-5 h-5 text-pink-400" />;
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diff = now.getTime() - time.getTime();

    const minutes = Math.floor(diff / 60000);
    if (minutes < 60) return `${minutes}m ago`;

    const hours = Math.floor(diff / 3600000);
    if (hours < 24) return `${hours}h ago`;

    const days = Math.floor(diff / 86400000);
    return `${days}d ago`;
  };

  return (
    <motion.div
      className="flex-1 flex flex-col h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="p-6 border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-sm">
        <h1 className="text-3xl text-white mb-2">Notifications</h1>
        <p className="text-slate-400">Stay updated with your matches</p>
      </div>

      {/* Notifications list */}
      <div className="flex-1 overflow-y-auto p-6">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full"
            />
          </div>
        ) : notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mb-4">
              <Bell className="w-10 h-10 text-pink-300" />
            </div>
            <h3 className="text-xl text-white mb-2">No Notifications</h3>
            <p className="text-pink-200/60">We'll notify you when something exciting happens!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 rounded-xl border transition-all ${
                  notification.read
                    ? 'bg-slate-800/30 border-slate-700/50'
                    : 'bg-pink-500/10 border-pink-500/30'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                    {getNotificationIcon(notification.type)}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-white mb-1">
                      {notification.message || 'New notification'}
                    </p>
                    <p className="text-sm text-pink-200/60">
                      {getTimeAgo(notification.timestamp)}
                    </p>

                    {!notification.read && (
                      <Button
                        onClick={() => handleMarkAsRead(notification.id)}
                        variant="ghost"
                        size="sm"
                        className="mt-2 text-pink-300 hover:text-pink-100 hover:bg-pink-900/30"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mark as read
                      </Button>
                    )}

                    {notification.type === 'survey' && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 bg-white/10 border-white/20 text-white hover:bg-white/20"
                      >
                        Take Survey
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
