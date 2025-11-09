import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Settings, HelpCircle, Info, Smile } from 'lucide-react';
import { Button } from './ui/button';
import { VibeSelector } from './VibeSelector';

interface HamburgerMenuProps {
  user: any;
  onClose: () => void;
  onOpenSettings?: () => void;
}

export function HamburgerMenu({ user, onClose, onOpenSettings }: HamburgerMenuProps) {
  const [selectedSection, setSelectedSection] = useState<'menu' | 'settings' | 'howto' | 'about' | 'vibe'>('menu');

  const handleSettingsClick = () => {
    if (onOpenSettings) {
      onOpenSettings();
      onClose();
    } else {
      setSelectedSection('settings');
    }
  };

  const menuItems = [
    { id: 'settings', label: 'Settings', icon: Settings, description: 'Manage your preferences', onClick: handleSettingsClick },
    { id: 'howto', label: 'How to Use', icon: HelpCircle, description: 'Learn about Mate' },
    { id: 'about', label: 'About Us', icon: Info, description: 'Meet the team' },
    { id: 'vibe', label: 'Your Vibe', icon: Smile, description: 'Set your vibe emoji' },
  ];

  return (
    <motion.div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-end"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="h-full w-full max-w-md bg-gradient-to-br from-purple-900 via-pink-900 to-rose-900 shadow-2xl overflow-hidden"
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/20 flex items-center justify-between">
          <h2 className="text-2xl text-white">
            {selectedSection === 'menu' && 'Menu'}
            {selectedSection === 'settings' && 'Settings'}
            {selectedSection === 'howto' && 'How to Use'}
            {selectedSection === 'about' && 'About Us'}
            {selectedSection === 'vibe' && 'Your Vibe'}
          </h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto h-[calc(100%-88px)]">
          <AnimatePresence mode="wait">
            {selectedSection === 'menu' && (
              <motion.div
                key="menu"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-3"
              >
                {menuItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => item.onClick ? item.onClick() : setSelectedSection(item.id as any)}
                      className="w-full p-4 bg-white/10 hover:bg-white/20 rounded-xl border border-white/20 transition-all text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-white">{item.label}</h3>
                          <p className="text-sm text-pink-200/60">{item.description}</p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            )}

            {selectedSection === 'settings' && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Button
                  onClick={() => setSelectedSection('menu')}
                  variant="ghost"
                  className="mb-4 text-pink-300 hover:text-pink-100"
                >
                  ← Back
                </Button>
                <div className="text-white">
                  <p>Settings are available in the Profile section.</p>
                  <p className="text-pink-200/60 mt-2">Access your profile from the sidebar to manage all your settings.</p>
                </div>
              </motion.div>
            )}

            {selectedSection === 'howto' && (
              <motion.div
                key="howto"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <Button
                  onClick={() => setSelectedSection('menu')}
                  variant="ghost"
                  className="mb-4 text-pink-300 hover:text-pink-100"
                >
                  ← Back
                </Button>

                <div className="space-y-4">
                  <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                    <h3 className="text-white mb-2">Swiping</h3>
                    <p className="text-pink-200/80 text-sm">
                      • Swipe up to pass on a profile<br />
                      • Double tap to like someone<br />
                      • Use action buttons at the bottom
                    </p>
                  </div>

                  <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                    <h3 className="text-white mb-2">Card Interaction</h3>
                    <p className="text-pink-200/80 text-sm">
                      • Side swipe to flip and see their photo<br />
                      • Tap again to flip back<br />
                      • Read their profile before deciding
                    </p>
                  </div>

                  <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                    <h3 className="text-white mb-2">Matching</h3>
                    <p className="text-pink-200/80 text-sm">
                      • When you both like each other, it's a match!<br />
                      • Send a message to start chatting<br />
                      • Be authentic and respectful
                    </p>
                  </div>

                  <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                    <h3 className="text-white mb-2">Your Vibe</h3>
                    <p className="text-pink-200/80 text-sm">
                      • Choose an emoji that represents your mood<br />
                      • Can only be changed once every 24 hours<br />
                      • Helps others understand your energy
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedSection === 'about' && (
              <motion.div
                key="about"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <Button
                  onClick={() => setSelectedSection('menu')}
                  variant="ghost"
                  className="mb-4 text-pink-300 hover:text-pink-100"
                >
                  ← Back
                </Button>

                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring' }}
                    className="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-pink-500/50"
                  >
                    <span className="text-4xl">❤️</span>
                  </motion.div>
                  <h3 className="text-2xl text-white mb-3">About Mate</h3>
                  <p className="text-pink-200/80 mb-6">
                    Mate is a dating app that combines cutting-edge technology with cosmic wisdom to help you find meaningful connections.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                    <h4 className="text-white mb-2">Our Mission</h4>
                    <p className="text-pink-200/80 text-sm">
                      To create authentic connections through smart matching, astrological insights, and meaningful interactions.
                    </p>
                  </div>

                  <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                    <h4 className="text-white mb-2">The Team</h4>
                    <p className="text-pink-200/80 text-sm">
                      Built by a passionate team of developers, designers, and relationship experts dedicated to helping people find love.
                    </p>
                  </div>

                  <div className="p-4 bg-white/10 rounded-xl border border-white/20">
                    <h4 className="text-white mb-2">Contact</h4>
                    <p className="text-pink-200/80 text-sm">
                      support@mate.com<br />
                      Follow us @mateapp
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedSection === 'vibe' && (
              <motion.div
                key="vibe"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <Button
                  onClick={() => setSelectedSection('menu')}
                  variant="ghost"
                  className="mb-4 text-pink-300 hover:text-pink-100"
                >
                  ← Back
                </Button>
                <VibeSelector user={user} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
