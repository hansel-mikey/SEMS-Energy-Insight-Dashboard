import { useEffect, useRef } from 'react';
import Highcharts from 'highcharts@11.4.6';
import { useTimeContext } from './TimeContext';

export function ConsumptionChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<Highcharts.Chart | null>(null);
  const { generateChartData, generateRealisticData, selectedPeriodicity, lastUpdated, filterDataToCurrent } = useTimeContext();

  useEffect(() => {
    if (!chartRef.current) return;

    const chartData = generateChartData();
    const { categories, dataPoints, timeUnit } = chartData;
    
    // Generate consumption data based on time context
    const consumptionData = generateRealisticData('consumption');
    const baseConsumption = parseInt(consumptionData.current.replace(/,/g, ''));
    
    // Generate realistic data points with deterministic behavior
    const fullData = Array.from({ length: dataPoints }, (_, i) => {
      const baseValue = baseConsumption / dataPoints;
      let periodicityFactor = 1.0;
      
      switch (selectedPeriodicity) {
        case '15 Minutes':
        case '30 Minutes':
          // Sub-hourly variations
          const minuteVariation = Math.sin((i * 15) / 60 * Math.PI) * 0.15;
          periodicityFactor = 1.0 + minuteVariation;
          break;
        case 'Hourly':
          // Hourly variations based on typical patterns
          const hour = i % 24;
          periodicityFactor = hour >= 8 && hour <= 18 ? 1.2 : hour >= 22 || hour <= 6 ? 0.8 : 1.0;
          break;
        case 'Daily':
          // Daily variations
          const dayOfWeek = i % 7;
          periodicityFactor = dayOfWeek >= 1 && dayOfWeek <= 5 ? 1.1 : 0.9;
          break;
        case 'Weekly':
          periodicityFactor = 1.0 + (Math.sin(i * Math.PI / 26) * 0.2);
          break;
        case 'Monthly':
          periodicityFactor = 1.0 + (Math.sin(i * Math.PI / 6) * 0.25);
          break;
      }
      
      // Use deterministic variance based on lastUpdated for consistent data
      const seedValue = Math.floor(lastUpdated / 60000) + i;
      const variance = 0.85 + (Math.sin(seedValue * 0.7654) * 0.5 + 0.5) * 0.3;
      return Math.round(baseValue * periodicityFactor * variance);
    });

    // Apply real-time filtering to only show data up to current time
    const { data, categories: filteredCategories } = filterDataToCurrent(fullData, categories);

    const options: Highcharts.Options = {
      accessibility: {
        enabled: false
      },
      chart: {
        type: 'line',
        height: 200,
        backgroundColor: 'transparent',
        style: {
          fontFamily: 'Noto Sans, sans-serif'
        },
        spacing: [10, 10, 10, 10],
        zoomType: 'x',
        scrollablePlotArea: selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes' ? {
          minWidth: Math.max(600, filteredCategories.length * 40),
          scrollPositionX: 1
        } : undefined
      },
      title: {
        text: '',
      },
      credits: {
        enabled: false
      },
      legend: {
        enabled: false
      },
      xAxis: {
        categories: filteredCategories,
        min: 0,
        max: Math.max(0, filteredCategories.length - 1),
        labels: {
          style: {
            color: '#868db6',
            fontSize: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? '12px' : '12px'
          },
          rotation: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? 0 : 0,
          step: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? 1 : 1
        },
        lineColor: '#dedede',
        tickColor: '#dedede',
        title: {
          text: `Time (${timeUnit})`,
          style: {
            color: '#868db6',
            fontSize: '12px'
          }
        }
      },
      yAxis: {
        title: {
          text: 'kWh',
          style: {
            color: '#868db6',
            fontSize: '12px'
          }
        },
        labels: {
          style: {
            color: '#868db6',
            fontSize: '12px'
          }
        },
        gridLineColor: '#f0f0f0'
      },
      tooltip: {
        shared: true,
        backgroundColor: '#ffffff',
        borderColor: '#dedede',
        borderRadius: 8,
        style: {
          color: '#2f4256',
          fontSize: '12px'
        },
        formatter: function() {
          const categoryLabel = filteredCategories[this.x] || 'N/A';
          return `<b>${categoryLabel}</b><br/>
                  Consumption: <b>${this.y} kWh</b>`;
        }
      },
      plotOptions: {
        line: {
          marker: {
            enabled: true,
            radius: 4,
            fillColor: '#2764a8',
            lineColor: '#ffffff',
            lineWidth: 2
          },
          lineWidth: 2,
          color: '#2764a8'
        },
        series: {
          animation: {
            duration: 1000
          }
        }
      },
      series: [{
        type: 'line',
        name: `Consumption (kWh per ${timeUnit})`,
        data: data,
        color: '#2764a8'
      }]
    };

    chartInstance.current = Highcharts.chart(chartRef.current, options);

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
        chartInstance.current = null;
      }
    };
  }, [generateChartData, generateRealisticData, selectedPeriodicity, lastUpdated]);

  return <div ref={chartRef} className="w-full h-full" />;
}