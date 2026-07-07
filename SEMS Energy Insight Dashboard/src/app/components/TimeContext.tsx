import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { differenceInDays, format, startOfWeek, addWeeks, addMonths, addDays, addHours, addMinutes } from 'date-fns';

interface TimeRange {
  start: Date;
  end: Date;
  label: string;
}

interface ChartDataResult {
  categories: string[];
  dataPoints: number;
  timeUnit: string;
}

interface TimeContextType {
  selectedDuration: string;
  selectedPeriodicity: string;
  timeRange: TimeRange | null;
  setSelectedDuration: (duration: string) => void;
  setSelectedPeriodicity: (periodicity: string) => void;
  setTimeRange: (range: TimeRange) => void;
  generateRealisticData: (type: string) => any;
  generateChartData: () => ChartDataResult;
  applyTimeRange: () => void;
  lastUpdated: number;
  filterDataToCurrent: (data: number[], categories: string[]) => { data: number[], categories: string[] };
}

const TimeContext = createContext<TimeContextType | undefined>(undefined);

export const useTimeContext = () => {
  const context = useContext(TimeContext);
  if (!context) {
    throw new Error('useTimeContext must be used within a TimeProvider');
  }
  return context;
};

export const TimeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedDuration, setSelectedDuration] = useState('Last 7 days');
  const [selectedPeriodicity, setSelectedPeriodicity] = useState('Daily');
  const [timeRange, setTimeRange] = useState<TimeRange | null>(null);
  const [lastUpdated, setLastUpdated] = useState(Date.now());

  const applyTimeRange = useCallback(() => {
    setLastUpdated(Date.now());
  }, []);



  const calculateDaysInRange = useCallback(() => {
    if (!timeRange) {
      // Default values based on selectedDuration
      switch (selectedDuration) {
        case 'Today': return 1;
        case 'Yesterday': return 1;
        case 'Last 7 days': return 7;
        case 'This Week': return 7;
        case 'Last Week': return 7;
        case 'This Month': return 30;
        case 'Last Month': return 30;
        case 'Last 3 months': return 90;
        case 'This Year': return 365;
        default: return 7; // Default to 7 days for Last 7 days
      }
    }
    
    const days = differenceInDays(timeRange.end, timeRange.start) + 1; // +1 to include both start and end days
    return Math.max(1, days);
  }, [timeRange, selectedDuration]);

  const getTimeRangeDates = useCallback(() => {
    if (timeRange) {
      return { start: timeRange.start, end: timeRange.end };
    }

    const now = new Date();
    let start: Date, end: Date;

    switch (selectedDuration) {
      case 'Today':
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
        break;
      case 'Yesterday':
        start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
        end = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 23, 59, 59);
        break;
      case 'This Week':
        start = startOfWeek(now);
        end = now;
        break;
      case 'Last Week':
        const lastWeekStart = startOfWeek(addWeeks(now, -1));
        start = lastWeekStart;
        end = addDays(lastWeekStart, 6);
        break;
      case 'Last 7 days':
        start = addDays(now, -7);
        end = now;
        break;
      case 'This Month':
        start = new Date(now.getFullYear(), now.getMonth(), 1);
        end = now;
        break;
      case 'Last Month':
        const lastMonth = addMonths(now, -1);
        start = new Date(lastMonth.getFullYear(), lastMonth.getMonth(), 1);
        end = new Date(now.getFullYear(), now.getMonth(), 0);
        break;
      case 'Last 3 months':
        start = addMonths(now, -3);
        end = now;
        break;
      case 'This Year':
        start = new Date(now.getFullYear(), 0, 1);
        end = now;
        break;
      default:
        start = addDays(now, -7);
        end = now;
    }

    return { start, end };
  }, [selectedDuration, timeRange]);

  const generateChartData = useCallback((): ChartDataResult => {
    const { start, end } = getTimeRangeDates();
    const now = new Date();
    const categories: string[] = [];
    let timeUnit = '';

    // Always limit data to current time - never show future data points
    const currentEnd = end > now ? now : end;

    switch (selectedPeriodicity) {
      case '15 Minutes': {
        timeUnit = '15min';
        let currentTime = new Date(start);
        
        while (currentTime <= currentEnd) {
          categories.push(format(currentTime, 'HH:mm'));
          currentTime = addMinutes(currentTime, 15);
          
          // Safety limit to prevent infinite loops
          if (categories.length >= 96) break;
        }
        break;
      }

      case '30 Minutes': {
        timeUnit = '30min';
        let currentTime = new Date(start);
        
        while (currentTime <= currentEnd) {
          categories.push(format(currentTime, 'HH:mm'));
          currentTime = addMinutes(currentTime, 30);
          
          // Safety limit to prevent infinite loops
          if (categories.length >= 48) break;
        }
        break;
      }

      case 'Hourly': {
        timeUnit = 'hour';
        let currentTime = new Date(start);
        
        while (currentTime <= currentEnd) {
          const totalCategories = Math.floor((currentEnd.getTime() - start.getTime()) / (1000 * 60 * 60)) + 1;
          if (totalCategories <= 24) {
            categories.push(format(currentTime, 'HH:mm'));
          } else {
            categories.push(format(currentTime, 'MMM dd HH:mm'));
          }
          currentTime = addHours(currentTime, 1);
          
          // Safety limit to prevent infinite loops
          if (categories.length >= 168) break;
        }
        break;
      }

      case 'Daily': {
        timeUnit = 'day';
        let currentTime = new Date(start.getFullYear(), start.getMonth(), start.getDate());
        const endOfCurrentDay = new Date(currentEnd.getFullYear(), currentEnd.getMonth(), currentEnd.getDate(), 23, 59, 59);
        
        while (currentTime <= endOfCurrentDay) {
          const totalDays = Math.floor((endOfCurrentDay.getTime() - new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime()) / (1000 * 60 * 60 * 24)) + 1;
          
          if (totalDays <= 7) {
            categories.push(format(currentTime, 'EEE'));
          } else if (totalDays <= 31) {
            categories.push(format(currentTime, 'MMM dd'));
          } else {
            categories.push(format(currentTime, 'MM/dd'));
          }
          currentTime = addDays(currentTime, 1);
          
          // Safety limit
          if (categories.length >= 365) break;
        }
        break;
      }

      case 'Weekly': {
        timeUnit = 'week';
        const totalWeeks = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 7));
        
        for (let i = 0; i < totalWeeks; i++) {
          const weekStart = addWeeks(start, i);
          if (totalWeeks <= 12) {
            categories.push(`Week ${i + 1}`);
          } else {
            categories.push(format(weekStart, 'MMM dd'));
          }
        }
        break;
      }

      case 'Monthly': {
        timeUnit = 'month';
        const totalMonths = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 30));
        
        for (let i = 0; i < totalMonths; i++) {
          const monthTime = addMonths(start, i);
          categories.push(format(monthTime, 'MMM yyyy'));
        }
        break;
      }

      default: {
        // Fallback to daily
        timeUnit = 'day';
        const totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        
        for (let i = 0; i < totalDays; i++) {
          const dayTime = addDays(start, i);
          categories.push(format(dayTime, 'MMM dd'));
        }
      }
    }

    return {
      categories: categories.slice(0, 100),
      dataPoints: Math.min(categories.length, 100),
      timeUnit
    };
  }, [selectedPeriodicity, getTimeRangeDates]);

  const getComparisonLabel = useCallback(() => {
    switch (selectedDuration) {
      case 'Today': return 'Yesterday';
      case 'Yesterday': return 'Day Before Yesterday';
      case 'Last 7 days': return 'Previous 7 days';
      case 'This Week': return 'Last Week';
      case 'Last Week': return 'Week Before Last';
      case 'This Month': return 'Last Month';
      case 'Last Month': return 'Previous Month';
      case 'Last 3 months': return 'Previous 3 months';
      case 'This Year': return 'Last Year';
      case 'Custom': return 'Previous Period';
      default: return 'Previous Period';
    }
  }, [selectedDuration]);

  const generateRealisticData = useCallback((type: string) => {
    const daysInRange = calculateDaysInRange();
    const comparisonLabel = getComparisonLabel();
    const baseConsumptionPerDay = 900 + Math.random() * 300; // 900-1200 kWh per day
    const totalBaseConsumption = baseConsumptionPerDay * daysInRange;
    
    // Add some variance based on time of update (for demo purposes)
    const variance = (Math.sin(lastUpdated / 100000) * 0.1) + 1; // ±10% variance
    
    switch (type) {
      case 'consumption':
        const currentConsumption = Math.round(totalBaseConsumption * variance);
        const lastPeriodConsumption = Math.round(totalBaseConsumption * 1.15 * (0.9 + Math.random() * 0.2));
        const change = Math.abs(currentConsumption - lastPeriodConsumption);
        const percentage = ((change / lastPeriodConsumption) * 100);
        
        return {
          current: currentConsumption.toLocaleString(),
          lastPeriod: lastPeriodConsumption.toLocaleString(),
          change: change.toLocaleString(),
          percentage: percentage.toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'sec':
        // SEC (Specific Energy Consumption) should be relatively stable per unit
        const baseSEC = 4.2; // kWh/kg base
        const currentSEC = baseSEC + (Math.random() * 2 - 1) * variance; // ±1 kWh/kg variance
        const lastPeriodSEC = baseSEC + (Math.random() * 2 - 1);
        const secChange = Math.abs(currentSEC - lastPeriodSEC);
        const secPercentage = ((secChange / lastPeriodSEC) * 100);
        
        return {
          current: currentSEC.toFixed(2),
          lastPeriod: lastPeriodSEC.toFixed(2),
          change: secChange.toFixed(2),
          percentage: secPercentage.toFixed(2),
          isIncrease: currentSEC > lastPeriodSEC,
          comparisonLabel: comparisonLabel
        };
      
      case 'runHours':
        // Run hours per day typically 16-20 hours for industrial machines
        const baseHoursPerDay = 18; // 18 hours per day average
        const totalRunHours = baseHoursPerDay * daysInRange * variance;
        const lastPeriodTotalHours = baseHoursPerDay * daysInRange * 0.9;
        
        const formatHours = (totalHours: number) => {
          const hours = Math.floor(totalHours);
          const minutes = Math.floor((totalHours - hours) * 60);
          const seconds = Math.floor(((totalHours - hours) * 60 - minutes) * 60);
          return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} hrs`;
        };
        
        return {
          current: formatHours(totalRunHours),
          lastPeriod: formatHours(lastPeriodTotalHours),
          changeHours: Math.abs(totalRunHours - lastPeriodTotalHours).toFixed(2),
          percentage: (((totalRunHours - lastPeriodTotalHours) / lastPeriodTotalHours) * 100).toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'idleHours':
        // Idle hours = 24 - run hours per day
        const baseIdleHoursPerDay = 6; // 6 hours idle per day
        const totalIdleHours = baseIdleHoursPerDay * daysInRange * (2 - variance); // Inverse relationship
        const lastPeriodIdleHours = baseIdleHoursPerDay * daysInRange * 1.1;
        
        const formatIdleHours = (totalHours: number) => {
          const hours = Math.floor(totalHours);
          const minutes = Math.floor((totalHours - hours) * 60);
          const seconds = Math.floor(((totalHours - hours) * 60 - minutes) * 60);
          return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} hrs`;
        };
        
        return {
          current: formatIdleHours(totalIdleHours),
          lastPeriod: formatIdleHours(lastPeriodIdleHours),
          changeHours: Math.abs(totalIdleHours - lastPeriodIdleHours).toFixed(2),
          percentage: (((lastPeriodIdleHours - totalIdleHours) / lastPeriodIdleHours) * 100).toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'energyLoss':
        // Energy loss typically 8-12% of total consumption during idle time
        const lossPercentage = 0.10; // 10% loss during idle
        const totalEnergyLoss = totalBaseConsumption * lossPercentage * variance;
        const lastPeriodLoss = totalBaseConsumption * lossPercentage * 1.2;
        const lossChange = Math.abs(totalEnergyLoss - lastPeriodLoss);
        const lossPercentageChange = ((lossChange / lastPeriodLoss) * 100);
        
        return {
          current: totalEnergyLoss.toFixed(2),
          lastPeriod: lastPeriodLoss.toFixed(2),
          change: lossChange.toFixed(2),
          percentage: lossPercentageChange.toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'co2DG':
        // DG CO2 emission: ~0.8 kg CO2 per kWh (diesel generators)
        const dgEmissionFactor = 0.8; // kg CO2 per kWh
        const dgConsumption = totalBaseConsumption * 0.15; // 15% from DG
        const currentDGEmission = (dgConsumption * dgEmissionFactor * variance) / 1000; // Convert to tons
        const lastPeriodDGEmission = (dgConsumption * dgEmissionFactor * 1.1) / 1000;
        
        return {
          current: currentDGEmission.toFixed(2),
          lastPeriod: lastPeriodDGEmission.toFixed(2),
          change: Math.abs(currentDGEmission - lastPeriodDGEmission).toFixed(2),
          percentage: (((currentDGEmission - lastPeriodDGEmission) / lastPeriodDGEmission) * 100).toFixed(2),
          isIncrease: currentDGEmission > lastPeriodDGEmission,
          comparisonLabel: comparisonLabel
        };
      
      case 'co2MSEB':
        // MSEB CO2 emission: ~0.7 kg CO2 per kWh (grid electricity)
        const msebEmissionFactor = 0.7; // kg CO2 per kWh
        const msebConsumption = totalBaseConsumption * 0.75; // 75% from MSEB
        const currentMSEBEmission = msebConsumption * msebEmissionFactor * variance;
        const lastPeriodMSEBEmission = msebConsumption * msebEmissionFactor * 1.3;
        
        return {
          current: currentMSEBEmission.toFixed(2),
          lastPeriod: lastPeriodMSEBEmission.toFixed(2),
          change: (currentMSEBEmission - lastPeriodMSEBEmission).toFixed(2),
          percentage: (((currentMSEBEmission - lastPeriodMSEBEmission) / lastPeriodMSEBEmission) * 100).toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'co2Saved':
        // CO2 saved through solar: ~0.05 kg CO2 per kWh saved
        const solarSavings = totalBaseConsumption * 0.1; // 10% solar
        const co2SavedFactor = 0.7; // kg CO2 saved per kWh from solar
        const currentCO2Saved = solarSavings * co2SavedFactor * variance;
        const lastPeriodCO2Saved = solarSavings * co2SavedFactor * 0.95;
        
        return {
          current: currentCO2Saved.toFixed(2),
          lastPeriod: lastPeriodCO2Saved.toFixed(2),
          change: Math.abs(currentCO2Saved - lastPeriodCO2Saved).toFixed(2),
          percentage: (((lastPeriodCO2Saved - currentCO2Saved) / lastPeriodCO2Saved) * 100).toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'dgConsumption':
        // DG fuel consumption in liters (rough conversion from kWh)
        const dgPowerConsumption = totalBaseConsumption * 0.15; // 15% from DG
        const fuelConsumptionRate = 0.25; // liters per kWh (typical for industrial DG)
        const currentFuelConsumption = dgPowerConsumption * fuelConsumptionRate * variance;
        const lastPeriodFuelConsumption = dgPowerConsumption * fuelConsumptionRate * 1.4;
        
        return {
          current: currentFuelConsumption.toFixed(2),
          lastPeriod: lastPeriodFuelConsumption.toFixed(2),
          change: (currentFuelConsumption - lastPeriodFuelConsumption).toFixed(2),
          percentage: (((currentFuelConsumption - lastPeriodFuelConsumption) / lastPeriodFuelConsumption) * 100).toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'solar':
        // Solar consumption range: 2000-3000 kWh daily
        const baseSolarPerDay = 2000 + Math.random() * 1000; // 2000-3000 kWh per day
        const totalSolarConsumption = baseSolarPerDay * daysInRange * variance;
        const lastPeriodSolarConsumption = baseSolarPerDay * daysInRange * (0.9 + Math.random() * 0.2);
        const solarChange = Math.abs(totalSolarConsumption - lastPeriodSolarConsumption);
        const solarPercentage = ((solarChange / lastPeriodSolarConsumption) * 100);
        
        return {
          current: Math.round(totalSolarConsumption).toLocaleString(),
          lastPeriod: Math.round(lastPeriodSolarConsumption).toLocaleString(),
          change: Math.round(solarChange).toLocaleString(),
          percentage: solarPercentage.toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'mseb':
        // MSEB consumption range: 3500-4500 kWh daily
        const baseMSEBPerDay = 3500 + Math.random() * 1000; // 3500-4500 kWh per day
        const totalMSEBConsumption = baseMSEBPerDay * daysInRange * variance;
        const lastPeriodMSEBConsumption = baseMSEBPerDay * daysInRange * (0.9 + Math.random() * 0.2);
        const msebChange = Math.abs(totalMSEBConsumption - lastPeriodMSEBConsumption);
        const msebPercentage = ((msebChange / lastPeriodMSEBConsumption) * 100);
        
        return {
          current: Math.round(totalMSEBConsumption).toLocaleString(),
          lastPeriod: Math.round(lastPeriodMSEBConsumption).toLocaleString(),
          change: Math.round(msebChange).toLocaleString(),
          percentage: msebPercentage.toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      case 'dg':
        // DG consumption range: 200-400 kWh daily
        const baseDGPerDay = 200 + Math.random() * 200; // 200-400 kWh per day
        const totalDGConsumption = baseDGPerDay * daysInRange * variance;
        const lastPeriodDGConsumption = baseDGPerDay * daysInRange * (0.9 + Math.random() * 0.2);
        const dgChange = Math.abs(totalDGConsumption - lastPeriodDGConsumption);
        const dgPercentage = ((dgChange / lastPeriodDGConsumption) * 100);
        
        return {
          current: Math.round(totalDGConsumption).toLocaleString(),
          lastPeriod: Math.round(lastPeriodDGConsumption).toLocaleString(),
          change: Math.round(dgChange).toLocaleString(),
          percentage: dgPercentage.toFixed(2),
          comparisonLabel: comparisonLabel
        };
      
      default:
        return { 
          current: '0', 
          lastPeriod: '0', 
          change: '0', 
          percentage: '0',
          comparisonLabel: comparisonLabel
        };
    }
  }, [calculateDaysInRange, lastUpdated, getComparisonLabel]);

  const filterDataToCurrent = useCallback((data: number[], categories: string[]) => {
    const now = new Date();
    const { start, end } = getTimeRangeDates();
    const currentEnd = end > now ? now : end;
    
    // If we're not dealing with real-time data, return as is
    if (end <= now) {
      return { data, categories };
    }
    
    // For real-time filtering, we need to filter based on current time
    const filteredData: number[] = [];
    const filteredCategories: string[] = [];
    
    for (let i = 0; i < categories.length; i++) {
      let timeForCategory: Date;
      
      switch (selectedPeriodicity) {
        case '15 Minutes':
          timeForCategory = addMinutes(start, i * 15);
          break;
        case '30 Minutes':
          timeForCategory = addMinutes(start, i * 30);
          break;
        case 'Hourly':
          timeForCategory = addHours(start, i);
          break;
        case 'Daily':
          timeForCategory = addDays(start, i);
          break;
        default:
          timeForCategory = addDays(start, i);
      }
      
      if (timeForCategory <= currentEnd) {
        filteredData.push(data[i]);
        filteredCategories.push(categories[i]);
      }
    }
    
    return { data: filteredData, categories: filteredCategories };
  }, [selectedPeriodicity, getTimeRangeDates]);

  // Auto-update for real-time data to ensure current time filtering
  React.useEffect(() => {
    // Determine if we need real-time updates based on duration and time range
    const needsRealTimeUpdate = () => {
      const { end } = getTimeRangeDates();
      const now = new Date();
      
      // If end time is close to current time (within next 24 hours), enable real-time updates
      const timeDifference = end.getTime() - now.getTime();
      return timeDifference <= 24 * 60 * 60 * 1000 && timeDifference >= -24 * 60 * 60 * 1000;
    };

    if (needsRealTimeUpdate()) {
      const updateInterval = (() => {
        switch (selectedPeriodicity) {
          case '15 Minutes': return 15 * 60 * 1000; // Update every 15 minutes
          case '30 Minutes': return 30 * 60 * 1000; // Update every 30 minutes
          case 'Hourly': return 60 * 60 * 1000; // Update every hour
          case 'Daily': return 60 * 60 * 1000; // Update every hour for daily view
          default: return 60 * 60 * 1000; // Default to hourly
        }
      })();

      const intervalId = setInterval(() => {
        setLastUpdated(Date.now());
      }, updateInterval);

      return () => clearInterval(intervalId);
    }
  }, [selectedDuration, selectedPeriodicity, getTimeRangeDates]);

  return (
    <TimeContext.Provider
      value={{
        selectedDuration,
        selectedPeriodicity,
        timeRange,
        setSelectedDuration,
        setSelectedPeriodicity,
        setTimeRange,
        generateRealisticData,
        generateChartData,
        applyTimeRange,
        lastUpdated,
        filterDataToCurrent,
      }}
    >
      {children}
    </TimeContext.Provider>
  );
};