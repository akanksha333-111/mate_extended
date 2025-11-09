import { motion } from 'motion/react';
import { Shield, Camera, Users, AlertTriangle, Phone, MapPin, CheckCircle, X } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { useState } from 'react';

interface SafetyCenterProps {
  onClose: () => void;
}

export function SafetyCenter({ onClose }: SafetyCenterProps) {
  const [photoVerified, setPhotoVerified] = useState(false);
  const [shareLocation, setShareLocation] = useState(false);
  const [trustedContacts, setTrustedContacts] = useState<string[]>([]);

  const safetyTips = [
    {
      icon: Camera,
      title: 'Verify Your Photos',
      description: 'Complete photo verification to get a verified badge',
      action: photoVerified ? 'Verified ✓' : 'Start Verification',
      status: photoVerified ? 'completed' : 'pending',
    },
    {
      icon: Users,
      title: 'Meet in Public',
      description: 'Always meet in public places for first dates',
      action: 'Learn More',
      status: 'info',
    },
    {
      icon: Phone,
      title: 'Trusted Contacts',
      description: 'Share your date details with trusted contacts',
      action: 'Add Contacts',
      status: trustedContacts.length > 0 ? 'completed' : 'pending',
    },
    {
      icon: MapPin,
      title: 'Share Location',
      description: 'Share live location during dates with trusted contacts',
      action: shareLocation ? 'Enabled' : 'Enable',
      status: shareLocation ? 'completed' : 'pending',
    },
  ];

  const reportingFeatures = [
    'Report suspicious behavior',
    'Block unwanted contacts',
    'Unmatch anytime',
    '24/7 Safety support',
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-end md:items-center justify-center p-4"
    >
      <motion.div
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="bg-gradient-to-br from-purple-950 via-pink-950 to-rose-950 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-white/10 shadow-2xl"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl text-white">Safety Center</h2>
              <p className="text-sm text-pink-200">Your safety is our priority</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)] space-y-6">
          {/* Safety Features */}
          <div>
            <h3 className="text-xl text-white mb-4">Safety Features</h3>
            <div className="space-y-3">
              {safetyTips.map((tip, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-pink-400/30 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      tip.status === 'completed'
                        ? 'bg-green-500/20'
                        : tip.status === 'pending'
                        ? 'bg-pink-500/20'
                        : 'bg-blue-500/20'
                    }`}>
                      <tip.icon className={`w-6 h-6 ${
                        tip.status === 'completed'
                          ? 'text-green-400'
                          : tip.status === 'pending'
                          ? 'text-pink-400'
                          : 'text-blue-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white mb-1">{tip.title}</h4>
                      <p className="text-sm text-pink-200/80 mb-3">{tip.description}</p>
                      <Button
                        size="sm"
                        variant={tip.status === 'completed' ? 'outline' : 'default'}
                        className={tip.status === 'completed' 
                          ? 'border-green-400/30 text-green-400 hover:bg-green-500/10'
                          : 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600'
                        }
                      >
                        {tip.status === 'completed' && <CheckCircle className="w-4 h-4 mr-2" />}
                        {tip.action}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Reporting & Blocking */}
          <div>
            <h3 className="text-xl text-white mb-4">Reporting & Blocking</h3>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-start gap-3 mb-4">
                <AlertTriangle className="w-6 h-6 text-rose-400 flex-shrink-0" />
                <div>
                  <p className="text-white mb-2">
                    We take safety seriously. If someone makes you uncomfortable:
                  </p>
                  <ul className="space-y-2">
                    {reportingFeatures.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-pink-200">
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Safety Tips */}
          <div>
            <h3 className="text-xl text-white mb-4">Dating Safety Tips</h3>
            <div className="p-4 bg-gradient-to-r from-pink-500/10 to-rose-500/10 rounded-2xl border border-pink-400/20">
              <ul className="space-y-3 text-sm text-white">
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 flex-shrink-0">•</span>
                  <span>Meet in a public place for first dates</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 flex-shrink-0">•</span>
                  <span>Tell a friend or family member about your plans</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 flex-shrink-0">•</span>
                  <span>Stay sober and in control</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 flex-shrink-0">•</span>
                  <span>Use your own transportation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 flex-shrink-0">•</span>
                  <span>Trust your instincts - if something feels off, leave</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 flex-shrink-0">•</span>
                  <span>Never share financial information</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-400/20">
            <div className="flex items-center gap-3 mb-3">
              <Phone className="w-6 h-6 text-rose-400" />
              <h4 className="text-white">Emergency Contact</h4>
            </div>
            <p className="text-sm text-pink-200 mb-3">
              If you're in immediate danger, call local emergency services
            </p>
            <Button
              variant="outline"
              className="w-full border-rose-400/30 text-rose-400 hover:bg-rose-500/10"
            >
              Emergency: 911
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
