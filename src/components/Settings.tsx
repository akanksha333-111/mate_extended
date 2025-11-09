import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, User, Bell, Lock, Eye, Heart, CreditCard, HelpCircle, Info, LogOut, Trash2, Shield, MapPin, Users, Sliders, Moon, Volume2, MessageCircle, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Slider } from './ui/slider';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from './ui/alert-dialog';
import { toast } from 'sonner@2.0.3';

interface SettingsProps {
  user: any;
  onBack: () => void;
  onLogout: () => void;
  onEditProfile: () => void;
}

export function Settings({ user, onBack, onLogout, onEditProfile }: SettingsProps) {
  const [notifications, setNotifications] = useState({
    matches: true,
    messages: true,
    likes: true,
    superLikes: true,
    topPicks: false,
    promotional: false,
  });

  const [privacy, setPrivacy] = useState({
    showDistance: true,
    showAge: true,
    showOnline: true,
    incognito: false,
    readReceipts: true,
  });

  const [preferences, setPreferences] = useState({
    darkMode: true,
    soundEffects: true,
    hapticFeedback: true,
  });

  const [discovery, setDiscovery] = useState({
    maxDistance: 50,
    ageRange: [22, 35],
    showMe: 'everyone',
  });

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Edit Profile',
          description: 'Change your photos and details',
          onClick: onEditProfile,
          showArrow: true,
        },
        {
          icon: CreditCard,
          label: 'Get Mate Premium',
          description: 'Unlock all features',
          onClick: () => toast.info('Premium features coming soon!'),
          showArrow: true,
          highlight: true,
        },
      ],
    },
    {
      title: 'Discovery Settings',
      items: [
        {
          icon: MapPin,
          label: 'Location',
          description: 'Manage your location',
          onClick: () => toast.info('Location settings'),
          showArrow: true,
        },
        {
          icon: Sliders,
          label: 'Maximum Distance',
          customContent: (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Maximum Distance</span>
                <span className="text-white">{discovery.maxDistance} km</span>
              </div>
              <Slider
                value={[discovery.maxDistance]}
                onValueChange={(value) => setDiscovery({ ...discovery, maxDistance: value[0] })}
                max={100}
                min={1}
                step={1}
                className="w-full"
              />
            </div>
          ),
        },
        {
          icon: Users,
          label: 'Age Range',
          customContent: (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Age Range</span>
                <span className="text-white">{discovery.ageRange[0]} - {discovery.ageRange[1]}</span>
              </div>
              <Slider
                value={discovery.ageRange}
                onValueChange={(value) => setDiscovery({ ...discovery, ageRange: value })}
                max={100}
                min={18}
                step={1}
                className="w-full"
              />
            </div>
          ),
        },
      ],
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: Heart,
          label: 'New Matches',
          toggle: notifications.matches,
          onToggle: (value: boolean) => setNotifications({ ...notifications, matches: value }),
        },
        {
          icon: MessageCircle,
          label: 'Messages',
          toggle: notifications.messages,
          onToggle: (value: boolean) => setNotifications({ ...notifications, messages: value }),
        },
        {
          icon: Heart,
          label: 'Likes',
          toggle: notifications.likes,
          onToggle: (value: boolean) => setNotifications({ ...notifications, likes: value }),
        },
        {
          icon: Bell,
          label: 'Top Picks',
          toggle: notifications.topPicks,
          onToggle: (value: boolean) => setNotifications({ ...notifications, topPicks: value }),
        },
      ],
    },
    {
      title: 'Privacy',
      items: [
        {
          icon: Eye,
          label: 'Incognito Mode',
          description: 'Only people you like can see you',
          toggle: privacy.incognito,
          onToggle: (value: boolean) => setPrivacy({ ...privacy, incognito: value }),
        },
        {
          icon: MapPin,
          label: 'Show Distance',
          toggle: privacy.showDistance,
          onToggle: (value: boolean) => setPrivacy({ ...privacy, showDistance: value }),
        },
        {
          icon: Users,
          label: 'Show Age',
          toggle: privacy.showAge,
          onToggle: (value: boolean) => setPrivacy({ ...privacy, showAge: value }),
        },
        {
          icon: Eye,
          label: 'Read Receipts',
          toggle: privacy.readReceipts,
          onToggle: (value: boolean) => setPrivacy({ ...privacy, readReceipts: value }),
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: Moon,
          label: 'Dark Mode',
          toggle: preferences.darkMode,
          onToggle: (value: boolean) => setPreferences({ ...preferences, darkMode: value }),
        },
        {
          icon: Volume2,
          label: 'Sound Effects',
          toggle: preferences.soundEffects,
          onToggle: (value: boolean) => setPreferences({ ...preferences, soundEffects: value }),
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: Shield,
          label: 'Safety Center',
          description: 'Tips and resources',
          onClick: () => toast.info('Safety Center'),
          showArrow: true,
        },
        {
          icon: HelpCircle,
          label: 'Help & Support',
          description: 'Get help or contact us',
          onClick: () => toast.info('Help & Support'),
          showArrow: true,
        },
        {
          icon: Info,
          label: 'About',
          description: 'Version 1.0.0',
          onClick: () => toast.info('Mate v1.0.0'),
          showArrow: true,
        },
      ],
    },
    {
      title: 'Account Actions',
      items: [
        {
          icon: LogOut,
          label: 'Logout',
          description: 'Sign out of your account',
          onClick: () => setShowLogoutDialog(true),
          showArrow: true,
          danger: true,
        },
        {
          icon: Trash2,
          label: 'Delete Account',
          description: 'Permanently delete your account',
          onClick: () => setShowDeleteDialog(true),
          showArrow: true,
          danger: true,
        },
      ],
    },
  ];

  return (
    <div className="h-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="w-10 h-10 rounded-xl bg-slate-800/50 hover:bg-slate-800/70 flex items-center justify-center transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <h1 className="text-xl text-white">Settings</h1>
          </div>
        </div>
      </div>

      {/* Settings Content */}
      <div className="px-6 py-6 space-y-8 max-w-2xl mx-auto">
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sectionIndex * 0.05 }}
            className="space-y-4"
          >
            <h2 className="text-sm uppercase tracking-wider text-slate-500 px-2">{section.title}</h2>
            
            <div className="bg-slate-800/30 rounded-2xl border border-slate-700/50 overflow-hidden divide-y divide-slate-700/50">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="p-4">
                  {item.customContent ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-800/50 flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-5 h-5 text-slate-400" />
                        </div>
                        <span className="text-white">{item.label}</span>
                      </div>
                      {item.customContent}
                    </div>
                  ) : (
                    <div
                      className={`flex items-center justify-between ${
                        item.onClick ? 'cursor-pointer' : ''
                      }`}
                      onClick={item.onClick}
                    >
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          item.highlight
                            ? 'bg-gradient-to-r from-pink-500 to-rose-500'
                            : 'bg-slate-800/50'
                        }`}>
                          <item.icon className={`w-5 h-5 ${
                            item.highlight ? 'text-white' : item.danger ? 'text-rose-400' : 'text-slate-400'
                          }`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className={`${item.danger ? 'text-rose-400' : 'text-white'}`}>
                            {item.label}
                          </div>
                          {item.description && (
                            <div className="text-sm text-slate-400 truncate">
                              {item.description}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {item.toggle !== undefined && item.onToggle && (
                        <Switch
                          checked={item.toggle}
                          onCheckedChange={item.onToggle}
                          className="ml-3"
                        />
                      )}
                      
                      {item.showArrow && (
                        <ChevronRight className="w-5 h-5 text-slate-500 ml-3 flex-shrink-0" />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* App Info */}
        <div className="text-center pt-8 pb-12 space-y-2">
          <p className="text-slate-500 text-sm">Mate Dating App</p>
          <p className="text-slate-600 text-xs">Version 1.0.0</p>
          <p className="text-slate-600 text-xs">Made with ❤️</p>
        </div>
      </div>

      {/* Logout Dialog */}
      <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
        <AlertDialogContent className="bg-slate-900/95 backdrop-blur-xl border-slate-700/50">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Logout</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              Are you sure you want to logout? You can always sign back in.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-800/50 border-slate-700/50 text-white hover:bg-slate-800/70">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                onLogout();
                toast.success('Logged out successfully');
              }}
              className="bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600"
            >
              Logout
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Account Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="bg-slate-900/95 backdrop-blur-xl border-slate-700/50">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">Delete Account</AlertDialogTitle>
            <AlertDialogDescription className="text-slate-400">
              This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-slate-800/50 border-slate-700/50 text-white hover:bg-slate-800/70">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                toast.success('Account deleted');
                onLogout();
              }}
              className="bg-gradient-to-r from-rose-500 to-red-500 hover:from-rose-600 hover:to-red-600"
            >
              Delete Account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
