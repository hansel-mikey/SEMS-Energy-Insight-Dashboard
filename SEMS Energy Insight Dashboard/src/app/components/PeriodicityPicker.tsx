import { useState, useEffect } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Button } from './ui/button';
import { ChevronDownIcon } from 'lucide-react';
import { useTimeContext } from './TimeContext';

interface PeriodicityPickerProps {
  onPeriodicityChange?: (periodicity: string) => void;
}

const getPeriodicityOptions = (duration: string) => {
  switch (duration) {
    case 'Today':
    case 'Yesterday':
      return {
        options: ['Hourly', '15 Minutes', '30 Minutes'],
        default: 'Hourly'
      };
    case 'Last 7 days':
    case 'This Week':
    case 'Last Week':
      return {
        options: ['Daily', 'Hourly'],
        default: 'Daily'
      };
    case 'This Month':
    case 'Last Month':
      return {
        options: ['Daily', 'Weekly'],
        default: 'Daily'
      };
    case 'Last 3 months':
      return {
        options: ['Weekly', 'Monthly', 'Daily'],
        default: 'Weekly'
      };
    case 'This Year':
      return {
        options: ['Monthly', 'Weekly'],
        default: 'Monthly'
      };
    case 'Custom':
      return {
        options: ['Hourly', 'Daily', 'Weekly', 'Monthly'],
        default: 'Daily'
      };
    default:
      return {
        options: ['Daily', 'Weekly', 'Monthly'],
        default: 'Daily'
      };
  }
};

export default function PeriodicityPicker({ onPeriodicityChange }: PeriodicityPickerProps) {
  const { selectedDuration, selectedPeriodicity, setSelectedPeriodicity, applyTimeRange } = useTimeContext();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const periodicityConfig = getPeriodicityOptions(selectedDuration);
    // Only update periodicity if current selection is not valid for the new duration
    if (!periodicityConfig.options.includes(selectedPeriodicity)) {
      setSelectedPeriodicity(periodicityConfig.default);
      onPeriodicityChange?.(periodicityConfig.default);
    }
  }, [selectedDuration, selectedPeriodicity, setSelectedPeriodicity, onPeriodicityChange]);

  const handlePeriodicitySelect = (option: string) => {
    setSelectedPeriodicity(option);
    onPeriodicityChange?.(option);
    // Trigger data refresh when periodicity changes
    applyTimeRange();
    setIsOpen(false);
  };

  const periodicityConfig = getPeriodicityOptions(selectedDuration);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          className="h-[46px] bg-[#f4f5f6] border-[#cdced0] hover:bg-[#e9eaeb] text-left justify-between px-4 min-w-[200px]"
        >
          <div className="flex items-center gap-2">
            <span className="text-[#8d969f] text-[14px] font-semibold">
              Periodicity :
            </span>
            <span className="text-[#2f4050] text-[14px]">
              {selectedPeriodicity}
            </span>
          </div>
          <ChevronDownIcon className="h-5 w-5 text-[#2F4050]" />
        </Button>
      </PopoverTrigger>
      
      <PopoverContent className="w-[200px] p-2" align="start">
        <div className="space-y-1">
          {periodicityConfig.options.map((option) => (
            <button
              key={option}
              onClick={() => handlePeriodicitySelect(option)}
              className={`w-full text-left px-3 py-2 rounded text-[14px] ${
                selectedPeriodicity === option
                  ? 'bg-[#e3f2fd] text-[#1976d2]'
                  : 'text-[#6c757d] hover:bg-gray-100'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}