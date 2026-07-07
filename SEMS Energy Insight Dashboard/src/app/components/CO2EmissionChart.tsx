import { useEffect, useRef } from 'react';
import Highcharts from 'highcharts@11.4.6';
import { useTimeContext } from './TimeContext';

export function CO2EmissionChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<Highcharts.Chart | null>(null);
  const { generateChartData, generateRealisticData, selectedPeriodicity, lastUpdated, filterDataToCurrent } = useTimeContext();

  useEffect(() => {
    if (!chartRef.current) return;

    const chartData = generateChartData();
    const { categories, dataPoints, timeUnit } = chartData;
    
    // Generate realistic CO2 emissions data based on time context
    const dgData = generateRealisticData('co2DG');
    const msebData = generateRealisticData('co2MSEB');
    
    // Parse the current values to get base emissions
    const currentDGEmissions = parseFloat(dgData.current);
    const currentMSEBEmissions = parseFloat(msebData.current);
    
    // Generate DG emissions data (in tons)
    const fullDgEmissions = Array.from({ length: dataPoints }, (_, i) => {
      const baseEmissions = currentDGEmissions / dataPoints;
      const seedValue = Math.floor(lastUpdated / 60000) + i;
      let periodicityFactor = 1.0;
      
      switch (selectedPeriodicity) {
        case 'Hourly':
          const hour = i % 24;
          periodicityFactor = hour >= 8 && hour <= 18 ? 1.3 : hour >= 22 || hour <= 6 ? 0.7 : 1.0;
          break;
        case 'Daily':
          const dayOfWeek = i % 7;
          periodicityFactor = dayOfWeek >= 1 && dayOfWeek <= 5 ? 1.1 : 0.8;
          break;
        default:
          periodicityFactor = 1.0;
      }
      
      const variance = 0.8 + (Math.sin(seedValue * 0.1357) * 0.5 + 0.5) * 0.4;
      return Math.max(0, baseEmissions * periodicityFactor * variance);
    });
    
    // Generate MSEB emissions data (in kg)
    const fullMsebEmissions = Array.from({ length: dataPoints }, (_, i) => {
      const baseEmissions = currentMSEBEmissions / dataPoints;
      const seedValue = Math.floor(lastUpdated / 60000) + i;
      let periodicityFactor = 1.0;
      
      switch (selectedPeriodicity) {
        case 'Hourly':
          const hour = i % 24;
          periodicityFactor = hour >= 8 && hour <= 18 ? 1.2 : hour >= 22 || hour <= 6 ? 0.8 : 1.0;
          break;
        case 'Daily':
          const dayOfWeek = i % 7;
          periodicityFactor = dayOfWeek >= 1 && dayOfWeek <= 5 ? 1.1 : 0.9;
          break;
        default:
          periodicityFactor = 1.0;
      }
      
      const variance = 0.85 + (Math.sin(seedValue * 0.2468) * 0.5 + 0.5) * 0.3;
      return Math.max(0, baseEmissions * periodicityFactor * variance);
    });

    // Apply real-time filtering to only show data up to current time
    const { data: dgEmissions, categories: filteredCategories } = filterDataToCurrent(fullDgEmissions, categories);
    const { data: msebEmissions } = filterDataToCurrent(fullMsebEmissions, categories);

    const options: Highcharts.Options = {
      accessibility: {
        enabled: false
      },
      chart: {
        type: 'area',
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
        }
      },
      yAxis: [{
        title: {
          text: 'DG Emissions (kg)',
          style: {
            color: '#d92d20',
            fontSize: '12px'
          }
        },
        labels: {
          style: {
            color: '#d92d20',
            fontSize: '12px'
          }
        },
        gridLineColor: '#f0f0f0'
      }, {
        title: {
          text: 'MSEB Emissions (kg)',
          style: {
            color: '#00a251',
            fontSize: '12px'
          }
        },
        labels: {
          style: {
            color: '#00a251',
            fontSize: '12px'
          }
        },
        opposite: true
      }],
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
            const unit = point.series.name === 'DG' ? 'tons' : 'kg';
            tooltip += `${point.series.name}: <b>${(point.y as number).toLocaleString()} ${unit}</b><br/>`;
          });
          return tooltip;
        }
      },
      plotOptions: {
        area: {
          fillOpacity: 0.3,
          marker: {
            enabled: true,
            radius: 3
          },
          lineWidth: 2
        },
        series: {
          animation: {
            duration: 1000
          }
        }
      },
      series: [{
        type: 'area',
        name: 'DG',
        data: dgEmissions,
        color: '#d92d20',
        yAxis: 0
      }, {
        type: 'area',
        name: 'MSEB',
        data: msebEmissions,
        color: '#00a251',
        yAxis: 1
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