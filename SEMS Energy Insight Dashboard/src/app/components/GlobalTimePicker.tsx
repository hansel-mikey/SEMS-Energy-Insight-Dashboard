import React, { useState, useEffect } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { CalendarIcon, ChevronDownIcon } from 'lucide-react';
import { format, subDays, subWeeks, subMonths, subYears, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';
import { useTimeContext } from './TimeContext';

export interface TimeRange {
  start: Date;
  end: Date;
  label: string;
}

const timeRangeOptions = [
  {
    label: 'Today',
    getValue: () => {
      const today = new Date();
      return { start: startOfDay(today), end: endOfDay(today) };
    }
  },
  {
    label: 'Yesterday',
    getValue: () => {
      const yesterday = subDays(new Date(), 1);
      return { start: startOfDay(yesterday), end: endOfDay(yesterday) };
    }
  },
  {
    label: 'Last 7 days',
    getValue: () => {
      const today = new Date();
      const last7Days = subDays(today, 6); // 6 days ago + today = 7 days total
      return { start: startOfDay(last7Days), end: endOfDay(today) };
    }
  },
  {
    label: 'This Week',
    getValue: () => {
      const today = new Date();
      return { start: startOfWeek(today), end: endOfWeek(today) };
    }
  },
  {
    label: 'Last Week',
    getValue: () => {
      const lastWeek = subWeeks(new Date(), 1);
      return { start: startOfWeek(lastWeek), end: endOfWeek(lastWeek) };
    }
  },
  {
    label: 'This Month',
    getValue: () => {
      const today = new Date();
      return { start: startOfMonth(today), end: endOfMonth(today) };
    }
  },
  {
    label: 'Last Month',
    getValue: () => {
      const lastMonth = subMonths(new Date(), 1);
      return { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) };
    }
  },
  {
    label: 'Last 3 months',
    getValue: () => {
      const today = new Date();
      const last3Months = subMonths(today, 3);
      return { start: startOfDay(last3Months), end: endOfDay(today) };
    }
  },
  {
    label: 'This Year',
    getValue: () => {
      const today = new Date();
      return { start: startOfYear(today), end: endOfYear(today) };
    }
  }
];

interface GlobalTimePickerProps {
  onDurationChange?: (duration: string) => void;
}

export default function GlobalTimePicker({ onDurationChange }: GlobalTimePickerProps) {
  const { selectedDuration, setSelectedDuration, setTimeRange, applyTimeRange } = useTimeContext();
  
  // Initialize with Last 7 days as default
  const defaultOption = timeRangeOptions.find(opt => opt.label === 'Last 7 days');
  const defaultRange = defaultOption ? defaultOption.getValue() : {
    start: subDays(new Date(), 6),
    end: new Date()
  };
  
  const [displayRange, setDisplayRange] = useState<TimeRange>({
    start: defaultRange.start,
    end: defaultRange.end,
    label: 'Last 7 days'
  });

  const [isOpen, setIsOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState('Last 7 days');
  const [customStartDate, setCustomStartDate] = useState<Date>(defaultRange.start);
  const [customEndDate, setCustomEndDate] = useState<Date>(defaultRange.end);
  const [customStartTime, setCustomStartTime] = useState('00:00');
  const [customEndTime, setCustomEndTime] = useState('23:59');

  // Initialize with Last 7 days range
  useEffect(() => {
    const last7DaysOption = timeRangeOptions.find(opt => opt.label === 'Last 7 days');
    if (last7DaysOption) {
      const range = last7DaysOption.getValue();
      const initialRange = {
        start: range.start,
        end: range.end,
        label: 'Last 7 days'
      };
      setDisplayRange(initialRange);
      setTimeRange(initialRange);
      setSelectedDuration('Last 7 days');
      applyTimeRange(); // Trigger initial data load
    }
  }, [setTimeRange, applyTimeRange, setSelectedDuration]);

  const handlePresetSelect = (option: typeof timeRangeOptions[0]) => {
    const range = option.getValue();
    
    // Set the selected preset
    setSelectedPreset(option.label);
    
    // Update the custom fields with the preset values
    setCustomStartDate(range.start);
    setCustomEndDate(range.end);
    setCustomStartTime(format(range.start, 'HH:mm'));
    setCustomEndTime(format(range.end, 'HH:mm'));
    
    // Update the display range for the button
    setDisplayRange({
      start: range.start,
      end: range.end,
      label: option.label
    });

    // Update context but don't apply yet (wait for Apply button)
    setSelectedDuration(option.label);
    setTimeRange({
      start: range.start,
      end: range.end,
      label: option.label
    });
  };

  const handleCustomApply = () => {
    // Parse time with error handling
    const parseTime = (timeStr: string) => {
      if (!timeStr || typeof timeStr !== 'string') return [0, 0];
      const parts = timeStr.split(':');
      const hours = parseInt(parts[0]) || 0;
      const minutes = parseInt(parts[1]) || 0;
      return [Math.max(0, Math.min(23, hours)), Math.max(0, Math.min(59, minutes))];
    };

    const [startHour, startMinute] = parseTime(customStartTime);
    const [endHour, endMinute] = parseTime(customEndTime);
    
    const startDateTime = new Date(customStartDate);
    startDateTime.setHours(startHour, startMinute, 0, 0);
    
    const endDateTime = new Date(customEndDate);
    endDateTime.setHours(endHour, endMinute, 0, 0);

    const label = selectedPreset === 'Custom' ? 'Custom' : selectedPreset;
    const newRange = {
      start: startDateTime,
      end: endDateTime,
      label: label
    };
    
    // Update display range
    setDisplayRange(newRange);
    
    // Update context
    setSelectedDuration(label);
    setTimeRange(newRange);
    
    // Trigger data update - THIS IS THE KEY CHANGE
    applyTimeRange();
    
    // Notify parent component
    onDurationChange?.(label);
    setIsOpen(false);
  };

  const formatDateRange = () => {
    try {
      return `${format(displayRange.start, 'dd MMM yyyy')} - ${format(displayRange.end, 'dd MMM yyyy')}`;
    } catch (error) {
      return 'Invalid Date Range';
    }
  };

  const formatTime12Hour = (time24: string) => {
    try {
      // Handle undefined or invalid input
      if (!time24 || typeof time24 !== 'string') {
        return '12:00 am';
      }

      const parts = time24.split(':');
      if (parts.length < 2) {
        return '12:00 am';
      }

      const hours = parseInt(parts[0]) || 0;
      const minutes = parseInt(parts[1]) || 0;

      // Validate hours and minutes
      const validHours = Math.max(0, Math.min(23, hours));
      const validMinutes = Math.max(0, Math.min(59, minutes));

      const period = validHours >= 12 ? 'pm' : 'am';
      const displayHours = validHours % 12 || 12;
      
      return `${displayHours.toString().padStart(2, '0')}:${validMinutes.toString().padStart(2, '0')} ${period}`;
    } catch (error) {
      return '12:00 am';
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-[14px] text-[#8d969f] font-semibold">Duration :</span>
      
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button 
            variant="outline" 
            className="h-[46px] bg-[#f4f5f6] border-[#cdced0] hover:bg-[#e9eaeb] text-left justify-between px-4 min-w-[300px]"
          >
            <div className="flex items-center gap-2">
              <span className="bg-[#2f4050] text-white px-2 py-1 rounded text-[12px] font-semibold">
                {displayRange.label}
              </span>
              <span className="text-[#2f4050] text-[14px]">
                {formatDateRange()}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <CalendarIcon className="h-5 w-5 text-[#4D4D4D]" />
              <ChevronDownIcon className="h-5 w-5 text-[#2F4050]" />
            </div>
          </Button>
        </PopoverTrigger>
        
        <PopoverContent className="w-[600px] p-0" align="start">
          <div className="flex">
            {/* Left Panel - Preset Options */}
            <div className="w-[220px] border-r border-gray-200 p-4 bg-[#f8f9fa]">
              <div className="space-y-1">
                <button
                  onClick={() => {
                    setSelectedPreset('Custom');
                    setSelectedDuration('Custom');
                  }}
                  className={`w-full text-left px-3 py-2 rounded text-[14px] ${
                    selectedPreset === 'Custom' ? 'bg-[#e3f2fd] text-[#1976d2]' : 'text-[#6c757d] hover:bg-gray-100'
                  }`}
                >
                  Custom
                </button>
                {timeRangeOptions.map((option) => (
                  <button
                    key={option.label}
                    onClick={() => handlePresetSelect(option)}
                    className={`w-full text-left px-3 py-2 rounded text-[14px] ${
                      selectedPreset === option.label
                        ? 'bg-[#e3f2fd] text-[#1976d2]'
                        : 'text-[#6c757d] hover:bg-gray-100'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Panel - Custom Date/Time Selection */}
            <div className="flex-1 p-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-[12px] text-[#17a2b8] font-medium mb-1">Start Date *</label>
                  <input
                    type="date"
                    value={format(customStartDate, 'yyyy-MM-dd')}
                    onChange={(e) => {
                      try {
                        setCustomStartDate(new Date(e.target.value));
                      } catch (error) {
                        // Handle invalid date
                        setCustomStartDate(new Date());
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#17a2b8]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#17a2b8] font-medium mb-1">Start Time *</label>
                  <input
                    type="time"
                    value={customStartTime}
                    onChange={(e) => setCustomStartTime(e.target.value || '00:00')}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#17a2b8]"
                  />
                  <div className="text-[12px] text-gray-500 mt-1">
                    {formatTime12Hour(customStartTime)}
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-[12px] text-[#17a2b8] font-medium mb-1">End Date *</label>
                  <input
                    type="date"
                    value={format(customEndDate, 'yyyy-MM-dd')}
                    onChange={(e) => {
                      try {
                        setCustomEndDate(new Date(e.target.value));
                      } catch (error) {
                        // Handle invalid date
                        setCustomEndDate(new Date());
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#17a2b8]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] text-[#17a2b8] font-medium mb-1">End Time *</label>
                  <input
                    type="time"
                    value={customEndTime}
                    onChange={(e) => setCustomEndTime(e.target.value || '23:59')}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#17a2b8]"
                  />
                  <div className="text-[12px] text-gray-500 mt-1">
                    {formatTime12Hour(customEndTime)}
                  </div>
                </div>
              </div>

              {/* Calendar Widget */}
              <div className="mb-4">
                <Calendar
                  mode="range"
                  selected={{
                    from: customStartDate,
                    to: customEndDate
                  }}
                  onSelect={(range) => {
                    if (range?.from) setCustomStartDate(range.from);
                    if (range?.to) setCustomEndDate(range.to);
                  }}
                  numberOfMonths={1}
                  className="rounded-md border"
                />
              </div>

              <div className="flex justify-end gap-2 mt-6">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-[14px] px-4 py-2"
                >
                  Cancel
                </Button>
                <Button 
                  size="sm"
                  onClick={handleCustomApply}
                  className="bg-[#007bff] hover:bg-[#0056b3] text-white text-[14px] px-4 py-2"
                >
                  Apply
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}