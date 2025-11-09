import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Send, MoreVertical, Check, CheckCheck, Video, Sparkles, Heart } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { VoiceMessage } from './VoiceMessage';
import { VideoCall } from './VideoCall';

interface ChatWindowProps {
  user: any;
  chat: any;
  onBack: () => void;
}

// Pre-existing messages for demo
const generateInitialMessages = (chatUserId: string, userName: string, currentUserId: string = 'demo-user') => [
  {
    id: '1',
    senderId: chatUserId,
    content: `Hey! Thanks for the match! 😊`,
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    status: 'read',
  },
  {
    id: '2',
    senderId: currentUserId,
    content: `Hi ${userName.split(',')[0]}! I'm excited to connect with you too! 🌟`,
    timestamp: new Date(Date.now() - 3540000).toISOString(),
    status: 'read',
  },
  {
    id: '3',
    senderId: chatUserId,
    content: `I saw you're into art and travel. Have you been to any cool places recently?`,
    timestamp: new Date(Date.now() - 3480000).toISOString(),
    status: 'read',
  },
  {
    id: '4',
    senderId: currentUserId,
    content: `Yes! I just got back from a trip to Japan. The art scene in Tokyo was incredible! Have you traveled much?`,
    timestamp: new Date(Date.now() - 3420000).toISOString(),
    status: 'read',
  },
  {
    id: '5',
    senderId: chatUserId,
    content: `That sounds amazing! I've been planning to visit Japan for so long. What was your favorite part?`,
    timestamp: new Date(Date.now() - 3360000).toISOString(),
    status: 'read',
  },
];

export function ChatWindow({ user, onBack, chat }: ChatWindowProps) {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [showActionDialog, setShowActionDialog] = useState(false);
  const [actionType, setActionType] = useState<'unmatch' | 'block' | 'report' | 'delete' | null>(null);
  const [reportReason, setReportReason] = useState('');
  const [showIcebreakers, setShowIcebreakers] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [inVideoCall, setInVideoCall] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Initialize with pre-existing messages
    if (chat && chat.userId && chat.name) {
      const initialMessages = generateInitialMessages(chat.userId, chat.name, user?.id || 'demo-user');
      setMessages(initialMessages);
      setLoading(false);

      // Then try to fetch from server
      fetchMessages();
      const interval = setInterval(fetchMessages, 5000); // Poll for new messages
      return () => clearInterval(interval);
    } else {
      setMessages([]);
      setLoading(false);
    }
  }, [chat?.userId]);

  useEffect(() => {
    // Scroll to bottom when messages change
    if (scrollRef.current) {
      setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTo({
            top: scrollRef.current.scrollHeight,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  }, [messages]);

  const fetchMessages = async () => {
    if (!chat?.userId || !user?.accessToken) return;
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/messages/${chat.userId}`,
        {
          headers: {
            'Authorization': `Bearer ${user.accessToken}`,
          },
        }
      );

      if (!response.ok) {
        console.log('Could not fetch messages from server, using local messages');
        return;
      }

      const data = await response.json();

      if (!data.error && Array.isArray(data) && data.length > 0) {
        setMessages(data);
      }
    } catch (error) {
      console.log('Failed to fetch messages from server:', error);
      // Continue with local messages
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    const optimisticMessage = {
      id: `temp-${Date.now()}`,
      senderId: user?.id || 'demo-user',
      content: newMessage,
      timestamp: new Date().toISOString(),
      status: 'sent',
    };

    // Add message optimistically
    setMessages(prev => Array.isArray(prev) ? [...prev, optimisticMessage] : [optimisticMessage]);
    setNewMessage('');
    setShowIcebreakers(false);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/messages/send`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${user.accessToken}`,
          },
          body: JSON.stringify({
            recipientId: chat.userId,
            content: newMessage,
          }),
        }
      );

      if (!response.ok) {
        console.log('Could not send message to server, keeping local message');
        return;
      }

      const data = await response.json();

      if (data.error) {
        console.log('Message send error:', data.error);
        return;
      }

      // Update with server response
      setMessages(prev => prev.map(m => 
        m.id === optimisticMessage.id ? data : m
      ));
    } catch (error) {
      console.log('Failed to send message to server:', error);
      // Message already added optimistically
    }
  };

  const handleVoiceMessage = async (audioBlob: Blob, duration: number) => {
    toast.success('Voice message sent!');
    const voiceMessage = {
      id: `voice-${Date.now()}`,
      senderId: user?.id || 'demo-user',
      content: `🎤 Voice message (${duration}s)`,
      timestamp: new Date().toISOString(),
      status: 'sent',
      type: 'voice',
    };
    setMessages(prev => Array.isArray(prev) ? [...prev, voiceMessage] : [voiceMessage]);
  };

  const handleTyping = (value: string) => {
    setNewMessage(value);
    
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    setIsTyping(true);
    
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 2000);
  };

  const handleAction = async () => {
    try {
      if (actionType === 'report') {
        if (!reportReason) {
          toast.error('Please provide a reason for reporting');
          return;
        }

        try {
          await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/report`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.accessToken}`,
              },
              body: JSON.stringify({
                targetUserId: chat.userId,
                reason: reportReason,
              }),
            }
          );
        } catch (error) {
          console.log('Could not report to server:', error);
        }

        toast.success('User reported and blocked');
        onBack();
      } else if (actionType === 'block') {
        try {
          await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/block`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.accessToken}`,
              },
              body: JSON.stringify({
                targetUserId: chat.userId,
              }),
            }
          );
        } catch (error) {
          console.log('Could not block on server:', error);
        }

        toast.success('User blocked');
        onBack();
      } else if (actionType === 'unmatch') {
        try {
          await fetch(
            `https://${projectId}.supabase.co/functions/v1/make-server-fa37b4ac/unmatch`,
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${user.accessToken}`,
              },
              body: JSON.stringify({
                targetUserId: chat.userId,
              }),
            }
          );
        } catch (error) {
          console.log('Could not unmatch on server:', error);
        }

        toast.success('Unmatched successfully');
        onBack();
      } else if (actionType === 'delete') {
        setMessages([]);
        toast.success('Conversation deleted');
      }

      setShowActionDialog(false);
      setActionType(null);
      setReportReason('');
    } catch (error) {
      console.error('Failed to perform action:', error);
      toast.error('Failed to perform action');
    }
  };

  if (inVideoCall) {
    return (
      <VideoCall
        partnerName={chat.name}
        partnerPhoto={chat.photo}
        onEndCall={() => setInVideoCall(false)}
      />
    );
  }

  return (
    <motion.div
      className="flex-1 flex flex-col h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="p-4 lg:p-6 border-b border-slate-800/50 flex items-center justify-between bg-slate-900/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-slate-800/50 hover:bg-slate-800/70 flex items-center justify-center transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-slate-700/50">
              <img src={chat.photo} alt={chat.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-white">{chat.name}</h2>
              <p className="text-sm text-slate-400">Active recently</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setInVideoCall(true)}
            className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 flex items-center justify-center transition-all shadow-lg shadow-purple-500/30"
          >
            <Video className="w-5 h-5 text-white" />
          </button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-10 h-10 rounded-xl bg-slate-800/50 hover:bg-slate-800/70 flex items-center justify-center transition-all">
                <MoreVertical className="w-5 h-5 text-white" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-slate-900/95 backdrop-blur-xl border-slate-700/50">
              <DropdownMenuItem
                onClick={() => {
                  setActionType('delete');
                  setShowActionDialog(true);
                }}
                className="text-white hover:bg-slate-800/50 cursor-pointer"
              >
                Delete Conversation
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setActionType('unmatch');
                  setShowActionDialog(true);
                }}
                className="text-white hover:bg-slate-800/50 cursor-pointer"
              >
                Unmatch
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setActionType('block');
                  setShowActionDialog(true);
                }}
                className="text-white hover:bg-slate-800/50 cursor-pointer"
              >
                Block
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setActionType('report');
                  setShowActionDialog(true);
                }}
                className="text-rose-400 hover:bg-slate-800/50 cursor-pointer"
              >
                Report
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-6" ref={scrollRef}>
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 border-4 border-pink-500 border-t-transparent rounded-full"
            />
          </div>
        ) : messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4">
            <div>
              <Heart className="w-16 h-16 text-pink-400 mx-auto mb-4 opacity-50" />
              <p className="text-slate-400">No messages yet</p>
              <p className="text-sm text-slate-500 mt-2">Start the conversation with {chat.name}!</p>
            </div>
            <button
              onClick={() => setShowIcebreakers(true)}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-pink-500/20 to-rose-500/20 border border-pink-400/30 rounded-xl text-pink-300 hover:border-pink-400/50 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Get conversation ideas
            </button>
          </div>
        ) : (
          <div className="space-y-4 max-w-4xl mx-auto">
            {Array.isArray(messages) && messages.map((message, index) => {
              const isMine = message.senderId === (user?.id || 'demo-user');
              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-md lg:max-w-lg px-4 py-3 rounded-2xl ${
                      isMine
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-br-md'
                        : 'bg-slate-800/60 text-white rounded-bl-md'
                    }`}
                  >
                    <p className="break-words">{message.content}</p>
                    <div className={`flex items-center gap-1 mt-1 text-xs ${isMine ? 'text-white/70 justify-end' : 'text-slate-400'}`}>
                      <span>{new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      {isMine && (
                        <>
                          {message.status === 'read' ? (
                            <CheckCheck className="w-3 h-3" />
                          ) : message.status === 'delivered' ? (
                            <CheckCheck className="w-3 h-3" />
                          ) : (
                            <Check className="w-3 h-3" />
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Message input */}
      <form onSubmit={handleSendMessage} className="p-4 lg:p-6 border-t border-slate-800/50 bg-slate-900/50 backdrop-blur-sm relative">
        <div className="flex items-center gap-2 max-w-4xl mx-auto">
          <div className="flex-shrink-0">
            <VoiceMessage onSend={handleVoiceMessage} />
          </div>
          
          <Input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => handleTyping(e.target.value)}
            className="flex-1 bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-500 focus:border-pink-500/50 focus:ring-pink-500/20 rounded-xl"
          />
          <Button
            type="submit"
            disabled={!newMessage.trim()}
            className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0 rounded-xl"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </form>

      {/* Action Dialog */}
      <AlertDialog open={showActionDialog} onOpenChange={setShowActionDialog}>
        <AlertDialogContent className="bg-slate-900/95 backdrop-blur-xl border-slate-700/50">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              {actionType === 'delete' && 'Delete Conversation?'}
              {actionType === 'unmatch' && 'Unmatch?'}
              {actionType === 'block' && 'Block User?'}
              {actionType === 'report' && 'Report User?'}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              {actionType === 'delete' && 'This will clear the chat history but keep your match.'}
              {actionType === 'unmatch' && 'This will remove the match and delete all messages.'}
              {actionType === 'block' && 'This will remove the match and prevent them from contacting you.'}
              {actionType === 'report' && (
                <div className="mt-4">
                  <p className="mb-3">This will report, block, and remove the match.</p>
                  <Input
                    placeholder="Reason for reporting..."
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-500"
                  />
                </div>
              )}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-800/50 border-slate-700/50 text-white hover:bg-slate-800/70">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleAction}
              className="bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600"
            >
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </motion.div>
  );
}
