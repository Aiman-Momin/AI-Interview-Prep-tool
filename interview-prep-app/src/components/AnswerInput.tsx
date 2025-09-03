
import { Send } from 'lucide-react';

type AnswerInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
};

const AnswerInput: React.FC<AnswerInputProps> = ({ value, onChange, onSubmit }) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      onSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your answer here..."
          className="answer-input"
          rows={6}
        />
        <div className="absolute bottom-2 right-2 text-xs text-gray-500">
          
        </div>
      </div>
      <div className="flex items-center justify-end">
        <button
          onClick={onSubmit}
          disabled={!value.trim()}
          className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send className="w-4 h-4" />
          Submit Answer
        </button>
      </div>
    </div>
  );
};

export default AnswerInput;