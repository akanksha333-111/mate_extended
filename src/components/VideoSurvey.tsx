import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';

interface VideoSurveyProps {
  onComplete: (data: any) => void;
}

const surveyQuestions = [
  {
    id: 1,
    question: "What would you do on a Saturday?",
    videoTheme: "from-blue-500 to-purple-500",
    options: [
      { id: 'a', text: "Adventure outdoors - hiking or exploring", trait: "adventurous" },
      { id: 'b', text: "Cozy cafe with a good book", trait: "introverted" },
      { id: 'c', text: "Social gathering with friends", trait: "social" },
      { id: 'd', text: "Creative project or hobby", trait: "creative" },
    ],
  },
  {
    id: 2,
    question: "How do you handle stress?",
    videoTheme: "from-purple-500 to-pink-500",
    options: [
      { id: 'a', text: "Exercise or physical activity", trait: "active" },
      { id: 'b', text: "Meditation or quiet time", trait: "mindful" },
      { id: 'c', text: "Talk it out with someone", trait: "communicative" },
      { id: 'd', text: "Dive into work or a project", trait: "focused" },
    ],
  },
  {
    id: 3,
    question: "Your ideal vacation is...",
    videoTheme: "from-pink-500 to-rose-500",
    options: [
      { id: 'a', text: "Beach resort with relaxation", trait: "relaxed" },
      { id: 'b', text: "City exploration and culture", trait: "curious" },
      { id: 'c', text: "Adventure sports and thrills", trait: "daring" },
      { id: 'd', text: "Countryside retreat with nature", trait: "peaceful" },
    ],
  },
];

export function VideoSurvey({ onComplete }: VideoSurveyProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const handleOptionSelect = (questionId: number, optionId: string, trait: string) => {
    setSelectedOption(optionId);
    setAnswers({ ...answers, [questionId]: { optionId, trait } });

    setTimeout(() => {
      if (currentQuestion < surveyQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        // Complete survey
        const traits = Object.values(answers).map((a: any) => a.trait);
        traits.push(surveyQuestions[currentQuestion].options.find(o => o.id === optionId)?.trait);
        onComplete({ answers, traits });
      }
    }, 600);
  };

  const question = surveyQuestions[currentQuestion];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-950 via-pink-950 to-rose-950 flex items-center justify-center p-8 relative overflow-hidden">
      {/* Background animation */}
      <motion.div
        className="absolute inset-0 opacity-20"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.4) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(236, 72, 153, 0.4) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.4) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="w-full max-w-4xl relative z-10">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-pink-200">Question {currentQuestion + 1} of {surveyQuestions.length}</span>
            <span className="text-pink-300">{Math.round(((currentQuestion + 1) / surveyQuestions.length) * 100)}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-500"
              initial={{ width: '0%' }}
              animate={{ width: `${((currentQuestion + 1) / surveyQuestions.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 100, rotateY: -20 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            exit={{ opacity: 0, x: -100, rotateY: 20 }}
            transition={{ duration: 0.5 }}
          >
            {/* Video mockup */}
            <div className="mb-8">
              <div className={`relative aspect-video bg-gradient-to-br ${question.videoTheme} rounded-2xl overflow-hidden shadow-2xl`}>
                <motion.div
                  className="absolute inset-0 bg-black/20"
                  animate={{ opacity: [0.2, 0.4, 0.2] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                
                <div className="relative z-10 h-full flex flex-col items-center justify-center p-8">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className="mb-6"
                  >
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl text-center text-white"
                  >
                    {question.question}
                  </motion.h2>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option, index) => (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  onClick={() => handleOptionSelect(question.id, option.id, option.trait)}
                  className={`p-6 rounded-xl text-left transition-all ${
                    selectedOption === option.id
                      ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/50 scale-105'
                      : 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option.text}</span>
                    {selectedOption === option.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring' }}
                      >
                        <ChevronRight className="w-5 h-5" />
                      </motion.div>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
