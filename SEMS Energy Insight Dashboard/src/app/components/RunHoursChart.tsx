import { useEffect, useRef } from 'react';
import Highcharts from 'highcharts@11.4.6';
import { useTimeContext } from './TimeContext';

export function RunHoursChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<Highcharts.Chart | null>(null);
  const { generateChartData, generateRealisticData, selectedPeriodicity, lastUpdated, filterDataToCurrent } = useTimeContext();

  useEffect(() => {
    if (!chartRef.current) return;

    const chartData = generateChartData();
    const { categories, dataPoints, timeUnit } = chartData;
    
    // Generate realistic run hours and idle hours data based on time context
    const runHoursData = generateRealisticData('runHours');
    const idleHoursData = generateRealisticData('idleHours');
    
    // Parse the current values to get base hours
    const parseHours = (timeStr: string) => {
      const match = timeStr.match(/(\d+):(\d+):(\d+)/);
      if (match) {
        return parseInt(match[1]) + parseInt(match[2]) / 60 + parseInt(match[3]) / 3600;
      }
      return 0;
    };
    
    const currentRunHours = parseHours(runHoursData.current);
    const currentIdleHours = parseHours(idleHoursData.current);
    
    // Generate data arrays with deterministic behavior
    const fullRunHours = Array.from({ length: dataPoints }, (_, i) => {
      const baseHours = currentRunHours / dataPoints;
      const seedValue = Math.floor(lastUpdated / 60000) + i;
      let periodicityFactor = 1.0;
      
      switch (selectedPeriodicity) {
        case 'Hourly':
          const hour = i % 24;
          periodicityFactor = hour >= 8 && hour <= 18 ? 1.2 : hour >= 22 || hour <= 6 ? 0.6 : 1.0;
          break;
        case 'Daily':
          const dayOfWeek = i % 7;
          periodicityFactor = dayOfWeek >= 1 && dayOfWeek <= 5 ? 1.1 : 0.8;
          break;
        default:
          periodicityFactor = 1.0;
      }
      
      const variance = 0.8 + (Math.sin(seedValue * 0.8765) * 0.5 + 0.5) * 0.4;
      return Math.max(0, baseHours * periodicityFactor * variance);
    });
    
    const fullIdleHours = Array.from({ length: dataPoints }, (_, i) => {
      const baseIdle = currentIdleHours / dataPoints;
      const seedValue = Math.floor(lastUpdated / 60000) + i;
      let periodicityFactor = 1.0;
      
      switch (selectedPeriodicity) {
        case 'Hourly':
          const hour = i % 24;
          periodicityFactor = hour >= 8 && hour <= 18 ? 0.8 : hour >= 22 || hour <= 6 ? 1.4 : 1.0;
          break;
        case 'Daily':
          const dayOfWeek = i % 7;
          periodicityFactor = dayOfWeek >= 1 && dayOfWeek <= 5 ? 0.9 : 1.2;
          break;
        default:
          periodicityFactor = 1.0;
      }
      
      const variance = 0.8 + (Math.sin(seedValue * 0.9876) * 0.5 + 0.5) * 0.4;
      return Math.max(0, baseIdle * periodicityFactor * variance);
    });

    // Apply real-time filtering to only show data up to current time
    const { data: runHours, categories: filteredCategories } = filterDataToCurrent(fullRunHours, categories);
    const { data: idleHours } = filterDataToCurrent(fullIdleHours, categories);

    const options: Highcharts.Options = {
      accessibility: {
        enabled: false
      },
      chart: {
        type: 'column',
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
        enabled: true,
        align: 'center',
        verticalAlign: 'bottom',
        itemStyle: {
          color: '#868db6',
          fontSize: '12px'
        }
      },
      xAxis: {
        categories: filteredCategories,
        min: 0,
        max: Math.max(0, filteredCategories.length - 1),
        labels: {
          style: {
            color: '#868db6',
            fontSize: '12px'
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
        },
        scrollbar: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? {
          enabled: true
        } : undefined
      },
      yAxis: {
        title: {
          text: 'Hours',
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
        gridLineColor: '#f0f0f0',
        stackLabels: {
          enabled: false
        }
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
          let tooltip = `<b>${categoryLabel}</b><br/>`;
          this.points?.forEach(point => {
            const hours = Math.floor(point.y as number);
            const minutes = Math.floor(((point.y as number) % 1) * 60);
            tooltip += `${point.series.name}: <b>${hours}:${minutes.toString().padStart(2, '0')} hrs</b><br/>`;
          });
          return tooltip;
        }
      },
      plotOptions: {
        column: {
          stacking: 'normal',
          dataLabels: {
            enabled: false
          }
        },
        series: {
          animation: {
            duration: 1000
          }
        }
      },
      series: [{
        type: 'column',
        name: 'Run Hours',
        data: runHours,
        color: '#2764a8'
      }, {
        type: 'column',
        name: 'Idle Hours',
        data: idleHours,
        color: '#00a251'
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