import { useEffect, useRef, useState } from 'react';
import svgPaths from "../imports/svg-te25ezi4n6";
import { Switch } from "./ui/switch";
import { useTimeContext } from "./TimeContext";

function ArrowDropDown() {
  return (
    <div className="relative shrink-0 size-5" data-name="arrow_drop_down">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="arrow_drop_down">
          <mask
            height="20"
            id="mask0_2_261"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="20"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="20"
              id="Bounding box"
              width="20"
            />
          </mask>
          <g mask="url(#mask0_2_261)">
            <path
              d={svgPaths.p113ace80}
              fill="var(--fill-0, #4D4D4D)"
              id="arrow_drop_down_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Info() {
  return (
    <div
      className="absolute left-1/2 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%] cursor-help hover:bg-gray-100 rounded transition-colors duration-200 p-0.5"
      data-name="info"
      title="Chart information and metrics"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="info">
          <mask
            height="20"
            id="mask0_2_257"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="20"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="20"
              id="Bounding box"
              width="20"
            />
          </mask>
          <g mask="url(#mask0_2_257)">
            <path
              d={svgPaths.p35de2c00}
              fill="var(--fill-0, #434343)"
              id="info_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Settings({ 
  onDataLabelsChange, 
  onLegendsChange, 
  onGradientChange,
  dataLabelsEnabled, 
  legendsEnabled,
  gradientEnabled,
  chartId
}: { 
  onDataLabelsChange: (enabled: boolean) => void;
  onLegendsChange: (enabled: boolean) => void;
  onGradientChange: (enabled: boolean) => void;
  dataLabelsEnabled: boolean;
  legendsEnabled: boolean;
  gradientEnabled: boolean;
  chartId: string;
}) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    };

    if (isSettingsOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSettingsOpen]);

  const handleSettingsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsSettingsOpen(!isSettingsOpen);
  };

  const handleDataLabelsChange = (checked: boolean) => {
    onDataLabelsChange(checked);
  };

  const handleLegendsChange = (checked: boolean) => {
    onLegendsChange(checked);
  };

  const handleGradientChange = (checked: boolean) => {
    onGradientChange(checked);
  };

  return (
    <div className="relative w-full h-full" ref={settingsRef}>
      {/* Settings Icon */}
      <div
        className="absolute left-1/2 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%] cursor-pointer hover:bg-gray-100 rounded transition-colors duration-200 p-0.5"
        data-name="settings"
        onClick={handleSettingsClick}
        title="Chart settings"
      >
        <svg
          className="block size-full pointer-events-none"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 20 20"
        >
          <g id="settings">
            <mask
              height="20"
              id={`mask0_2_253_${chartId}`}
              maskUnits="userSpaceOnUse"
              style={{ maskType: "alpha" }}
              width="20"
              x="0"
              y="0"
            >
              <rect
                fill="var(--fill-0, #D9D9D9)"
                height="20"
                id="Bounding box"
                width="20"
              />
            </mask>
            <g mask={`url(#mask0_2_253_${chartId})`}>
              <path
                d={svgPaths.p33b0ea00}
                fill="var(--fill-0, #434343)"
                id={`settings_2_${chartId}`}
              />
            </g>
          </g>
        </svg>
      </div>

      {/* Settings Dropdown Menu */}
      {isSettingsOpen && (
        <div 
          className="absolute top-8 right-0 bg-white border border-gray-200 rounded-lg shadow-lg z-[10000] min-w-[200px] py-4 px-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="space-y-4">
            <h4 className="text-sm font-medium text-gray-900 mb-4 border-b border-gray-100 pb-2">
              Chart Settings
            </h4>
            
            <div className="flex items-center justify-between py-1">
              <label 
                htmlFor={`legends-${chartId}`} 
                className="text-sm font-medium text-gray-900 cursor-pointer flex-1"
              >
                Legend
              </label>
              <Switch
                id={`legends-${chartId}`}
                checked={legendsEnabled}
                onCheckedChange={handleLegendsChange}
              />
            </div>
            
            <div className="flex items-center justify-between py-1">
              <label 
                htmlFor={`data-labels-${chartId}`} 
                className="text-sm font-medium text-gray-900 cursor-pointer flex-1"
              >
                Labels
              </label>
              <Switch
                id={`data-labels-${chartId}`}
                checked={dataLabelsEnabled}
                onCheckedChange={handleDataLabelsChange}
              />
            </div>

            <div className="flex items-center justify-between py-1">
              <label 
                htmlFor={`gradient-${chartId}`} 
                className="text-sm font-medium text-gray-900 cursor-pointer flex-1"
              >
                Enable Gradient
              </label>
              <Switch
                id={`gradient-${chartId}`}
                checked={gradientEnabled}
                onCheckedChange={handleGradientChange}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Menu() {
  return (
    <div 
      className="relative shrink-0 size-5 cursor-pointer hover:bg-gray-100 rounded transition-colors duration-200 p-0.5" 
      data-name="menu"
      title="Chart options"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="menu">
          <mask
            height="20"
            id="mask0_2_249"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="20"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="20"
              id="Bounding box"
              width="20"
            />
          </mask>
          <g mask="url(#mask0_2_249)">
            <path
              d={svgPaths.p14882080}
              fill="var(--fill-0, #434343)"
              id="menu_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

const SEC_MACHINE_OPTIONS = [
  { value: 'B IMM 1300 TA', label: 'B IMM 1300 TA SEC' },
  { value: 'B IMM 2000T KM', label: 'B IMM 2000T KM SEC' },
  { value: 'B IMM 2300 TA ENGEL', label: 'B IMM 2300T TA ENGEL SEC' },
  { value: 'B IMM 2300 TB KM', label: 'B IMM 2300T TB KM SEC' },
  { value: 'B KTX IMG', label: 'B KTX IMG ENERGY' }
];

const SEC_MACHINE_DATA = {
  'B IMM 1300 TA': [3.8, 4.1, 4.2, 3.9, 4.0, 4.3, 4.5, 4.2, 4.0],
  'B IMM 2000T KM': [3.9, 4.2, 4.3, 4.1, 4.0, 4.4, 4.5, 4.3, 4.1],
  'B IMM 2300 TA ENGEL': [3.8, 4.0, 4.1, 3.9, 4.2, 4.4, 4.5, 4.3, 4.0],
  'B IMM 2300 TB KM': [4.0, 4.1, 4.2, 4.0, 3.9, 4.3, 4.5, 4.4, 4.1],
  'B KTX IMG': [3.9, 4.0, 4.3, 4.2, 3.8, 4.1, 4.5, 4.4, 4.2]
};

// Safe chart destruction helper
const safeDestroySECChart = (chartRef: React.RefObject<any>, chartInstance?: any) => {
  try {
    // Try to destroy from chartRef first
    if (chartRef?.current?.highchartsChart) {
      if (typeof chartRef.current.highchartsChart.destroy === 'function') {
        chartRef.current.highchartsChart.destroy();
      }
      chartRef.current.highchartsChart = null;
    }
    
    // Try to destroy from chartInstance if provided
    if (chartInstance && typeof chartInstance.destroy === 'function') {
      chartInstance.destroy();
    }
  } catch (error) {
    // Silently handle destruction errors as they're often not critical
    console.debug("SEC Chart destruction warning:", error);
  }
};

function SECLineChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const { generateRealisticData, generateChartData, lastUpdated, selectedPeriodicity, filterDataToCurrent } = useTimeContext();
  const [selectedSECMachine, setSelectedSECMachine] = useState('B IMM 1300 TA');
  const [isSECDropdownOpen, setIsSECDropdownOpen] = useState(false);
  const [dataLabelsEnabled, setDataLabelsEnabled] = useState(false);
  const [legendsEnabled, setLegendsEnabled] = useState(false);
  const [gradientEnabled, setGradientEnabled] = useState(false);
  const secDropdownRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!chartRef.current) return;

    let chart: any = null;

    // Import Highcharts dynamically
    import('highcharts').then(async (Highcharts) => {
      if (!chartRef.current) return;

      try {
        // Import and initialize modules properly
        const [ExportingModule, ExportDataModule] = await Promise.all([
          import('highcharts/modules/exporting'),
          import('highcharts/modules/export-data')
        ]);

        // Initialize modules correctly
        if (ExportingModule.default && typeof ExportingModule.default === 'function') {
          ExportingModule.default(Highcharts.default);
        }
        if (ExportDataModule.default && typeof ExportDataModule.default === 'function') {
          ExportDataModule.default(Highcharts.default);
        }
      } catch (error) {
        console.warn('Could not load Highcharts modules:', error);
      }

      // Use the enhanced chart data generation from TimeContext
      const chartData = generateChartData();
      const { categories, dataPoints, timeUnit } = chartData;
      
      // Generate SEC data with realistic variations based on machine and time
      const baseData = SEC_MACHINE_DATA[selectedSECMachine] || SEC_MACHINE_DATA['B IMM 1300 TA'];
      const baseSECValue = baseData.reduce((a, b) => a + b, 0) / baseData.length;
      
      // Generate realistic variation based on time context
      const secData = generateRealisticData("sec");
      const variationFactor = parseFloat(secData.current) / baseSECValue;

      // Generate SEC values that respect the selected periodicity and real-time behavior
      const fullSECValues = Array.from({ length: dataPoints }, (_, i) => {
        const baseValue = baseSECValue * variationFactor;
        const timeVariation = Math.sin((i / dataPoints) * Math.PI * 2) * 0.3;
        // Use lastUpdated to ensure consistent data until time actually passes
        const seedValue = Math.floor(lastUpdated / 60000) + i; // Change every minute
        const randomVariation = (Math.sin(seedValue * 0.1234) * 0.5 - 0.25) * 0.4;
        
        // Add periodicity-specific variations
        let periodicityFactor = 1.0;
        switch (selectedPeriodicity) {
          case '15 Minutes':
          case '30 Minutes':
            // More granular variations for sub-hourly data
            const minuteVariation = Math.sin((i * 15) / 60 * Math.PI) * 0.1;
            periodicityFactor = 1.0 + minuteVariation;
            break;
          case 'Hourly':
            // Hourly variations based on typical production patterns
            const hour = i % 24;
            periodicityFactor = hour >= 8 && hour <= 18 ? 1.1 : hour >= 22 || hour <= 6 ? 0.9 : 1.0;
            break;
          case 'Daily':
            // Daily variations with slight weekly pattern
            const dayOfWeek = i % 7;
            periodicityFactor = dayOfWeek >= 1 && dayOfWeek <= 5 ? 1.05 : 0.95;
            break;
          case 'Weekly':
            // Weekly variations
            periodicityFactor = 1.0 + (Math.sin(i * Math.PI / 26) * 0.1);
            break;
          case 'Monthly':
            // Monthly variations
            periodicityFactor = 1.0 + (Math.sin(i * Math.PI / 6) * 0.15);
            break;
        }
        
        return parseFloat(Math.max(2.0, Math.min(5.5, 
          baseValue * periodicityFactor + timeVariation + randomVariation
        )).toFixed(2));
      });

      // Apply real-time filtering to only show data up to current time
      const { data: secValues, categories: filteredCategories } = filterDataToCurrent(fullSECValues, categories);

      // Safely destroy existing chart
      safeDestroySECChart(chartRef, chartInstanceRef.current);

      // Calculate dynamic y-axis range based on data
      const dataMin = Math.min(...secValues);
      const dataMax = Math.max(...secValues);
      const dataRange = dataMax - dataMin;
      
      // Add padding (20% of data range, minimum 0.5)
      const padding = Math.max(dataRange * 0.2, 0.5);
      const yAxisMin = Math.max(0, Math.floor((dataMin - padding) * 2) / 2); // Round to nearest 0.5
      const yAxisMax = Math.ceil((dataMax + padding) * 2) / 2; // Round to nearest 0.5
      
      // Calculate appropriate tick interval
      const yAxisRange = yAxisMax - yAxisMin;
      let tickInterval = 0.5;
      if (yAxisRange > 5) {
        tickInterval = 1;
      } else if (yAxisRange > 2) {
        tickInterval = 0.5;
      } else {
        tickInterval = 0.2;
      }

      // Create gradient definition
      const areaFillColor = gradientEnabled ? {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
          [0, 'rgba(71, 59, 167, 0.3)'],
          [1, 'rgba(71, 59, 167, 0.05)']
        ]
      } : 'rgba(71, 59, 167, 0.1)';

      chart = Highcharts.default.chart(chartRef.current, {
        accessibility: {
          enabled: false,
        },
        chart: {
          type: gradientEnabled ? 'areaspline' : 'line',
          backgroundColor: 'transparent',
          height: 320,
          spacingTop: 20,
          spacingRight: 30,
          spacingBottom: legendsEnabled ? 80 : (filteredCategories.length > 24 ? 60 : 50),
          spacingLeft: 0,
          zoomType: 'xy',
          scrollablePlotArea: selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes' ? {
            minWidth: Math.max(800, filteredCategories.length * 60),
            scrollPositionX: 0
          } : undefined,
          resetZoomButton: {
            theme: {
              fill: '#2764a8',
              stroke: '#2764a8',
              r: 3,
              style: {
                color: 'white',
                fontSize: '12px'
              }
            },
            position: {
              align: 'right',
              verticalAlign: 'top',
              x: -10,
              y: 10
            }
          },
          animation: {
            duration: 1000
          },
          // Prevent chart from being recreated during zoom operations
          events: {
            selection: function(event) {
              // Allow zoom without triggering useEffect dependencies
              return true;
            }
          }
        },
        title: {
          text: undefined,
        },
        xAxis: {
          categories: filteredCategories,  // FIXED: Use filteredCategories consistently
          min: 0,
          max: Math.max(0, filteredCategories.length - 1),  // FIXED: Use filteredCategories
          labels: {
            style: {
              color: '#333333',
              fontSize: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? '12px' : 
                       filteredCategories.length > 31 ? '9px' : filteredCategories.length > 12 ? '10px' : '12px',  // FIXED: Use filteredCategories
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 'normal'
            },
            rotation: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? 0 : 
                     filteredCategories.length > 24 ? -45 : 0,  // FIXED: Use filteredCategories
            step: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? 1 : null,
            overflow: 'justify',
            autoRotation: false,
            y: 20
          },
          lineWidth: 1,
          lineColor: '#CCCCCC',
          tickWidth: 1,
          tickLength: 5,
          tickColor: '#CCCCCC',
          gridLineWidth: 0,
          crosshair: {
            width: 1,
            color: '#cccccc',
            dashStyle: 'Dash'
          },
          title: {
            text: `Time (${timeUnit})`,
            style: {
              color: '#707070',
              fontSize: '12px',
              fontFamily: 'Noto Sans, sans-serif'
            }
          },
          scrollbar: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? {
            enabled: true
          } : undefined
        },
        yAxis: {
          title: {
            text: 'kWh/kg',
            style: {
              color: '#707070',
              fontSize: '16px',
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 'normal'
            },
            rotation: 270,
            margin: 40
          },
          labels: {
            style: {
              color: '#707070',
              fontSize: '12px',
              fontFamily: 'Noto Sans, sans-serif',
              fontWeight: 'normal'
            },
            align: 'right',
            x: -10,
            formatter: function() {
              return this.value.toFixed(2);
            }
          },
          gridLineColor: '#CCCCCC',
          gridLineWidth: 1,
          lineWidth: 0,
          tickWidth: 0,
          min: yAxisMin,
          max: yAxisMax,
          tickInterval: tickInterval,
          startOnTick: false,
          endOnTick: false,
          crosshair: {
            width: 1,
            color: '#cccccc',
            dashStyle: 'Dash'
          },
          plotLines: [
            {
              color: '#FF0000',
              width: 1.5,
              value: 4.5,
              dashStyle: 'Dash',
              zIndex: 2,
              label: {
                text: 'Threshold (4.5)',
                align: 'right',
                style: {
                  color: '#FF0000',
                  fontSize: '10px',
                  fontWeight: 'bold'
                },
                x: -5,
                y: -5
              }
            }
          ]
        },
        legend: {
          enabled: legendsEnabled,
          layout: 'horizontal',
          align: 'center',
          verticalAlign: 'bottom',
          y: -10,
          itemStyle: {
            color: '#5f5f5f',
            fontSize: '12px',
            fontFamily: 'Noto Sans, sans-serif'
          },
          symbolHeight: 12,
          symbolWidth: 18,
          symbolRadius: 6,
          itemMarginTop: 2,
          itemMarginBottom: 2,
          padding: 2
        },
        plotOptions: {
          areaspline: {
            animation: {
              duration: 2000
            },
            marker: {
              enabled: true,
              radius: 5,
              fillColor: '#473BA7',
              lineWidth: 0,
              states: {
                hover: {
                  enabled: true,
                  fillColor: '#5A4BB7',
                  lineWidth: 2,
                  lineColor: '#ffffff',
                  radius: 7,
                  animation: {
                    duration: 150
                  }
                }
              }
            },
            lineWidth: 2,
            color: '#473BA7',
            fillColor: areaFillColor,
            states: {
              hover: {
                lineWidth: 3
              }
            },
            connectNulls: true,
            dataLabels: {
              enabled: dataLabelsEnabled,
              style: {
                color: '#473BA7',
                fontSize: '11px',
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 'bold'
              },
              format: '{y:.2f}',
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              borderColor: '#473BA7',
              borderRadius: 3,
              borderWidth: 1,
              padding: 4
            }
          },
          line: {
            animation: {
              duration: 2000
            },
            marker: {
              enabled: true,
              radius: 5,
              fillColor: '#473BA7',
              lineWidth: 0,
              states: {
                hover: {
                  enabled: true,
                  fillColor: '#5A4BB7',
                  lineWidth: 2,
                  lineColor: '#ffffff',
                  radius: 7,
                  animation: {
                    duration: 150
                  }
                }
              }
            },
            lineWidth: 2,
            color: '#473BA7',
            states: {
              hover: {
                lineWidth: 3
              }
            },
            connectNulls: true,
            step: false,
            dataLabels: {
              enabled: dataLabelsEnabled,
              style: {
                color: '#473BA7',
                fontSize: '11px',
                fontFamily: 'Noto Sans, sans-serif',
                fontWeight: 'bold'
              },
              format: '{y:.2f}',
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              borderColor: '#473BA7',
              borderRadius: 3,
              borderWidth: 1,
              padding: 4
            }
          },
          series: {
            animation: {
              duration: 1500
            },
            connectNulls: false,
            threshold: null,
            // FIXED: Prevent series from being redrawn during zoom
            allowPointSelect: false,
            stickyTracking: true
          }
        },
        series: [
          {
            name: 'SEC (kWh/kg)',
            type: gradientEnabled ? 'areaspline' : 'line',
            data: secValues,
            color: '#473BA7',
            fillColor: gradientEnabled ? areaFillColor : undefined,
            showInLegend: legendsEnabled
          }
        ],
        credits: {
          enabled: false,
        },
        exporting: {
          enabled: false
        },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#473BA7',
          borderRadius: 8,
          borderWidth: 2,
          shadow: {
            color: 'rgba(0, 0, 0, 0.3)',
            width: 5,
            offsetX: 2,
            offsetY: 2
          },
          style: {
            fontSize: '12px',
            fontFamily: 'Noto Sans, sans-serif'
          },
          useHTML: true,
          formatter: function() {
            const value = this.y;
            let status = '';
            let statusColor = '';
            
            if (value <= 2.0) {
              status = 'Excellent';
              statusColor = '#00A251';
            } else if (value <= 4.5) {
              status = 'Warning';
              statusColor = '#FF823F';
            } else {
              status = 'Critical';
              statusColor = '#D92D20';
            }
            
            // FIXED: Get the label based on the actual point index in filtered data
            const categoryLabel = filteredCategories[this.x] || filteredCategories[this.point.index] || 'N/A';
            
            return `
              <div style="padding: 8px;">
                <div style="font-weight: bold; margin-bottom: 4px; color: #473BA7;">
                  ${categoryLabel}
                </div>
                <div style="margin-bottom: 4px;">
                  <span style="color: #473BA7;">●</span> 
                  <strong>SEC:</strong> ${value.toFixed(2)} kWh/kg
                </div>
                <div style="font-size: 11px; color: ${statusColor}; font-weight: bold;">
                  Status: ${status}
                </div>
                <div style="font-size: 10px; color: #666; margin-top: 4px;">
                  Target: 2.0 kWh/kg | Threshold: 4.5 kWh/kg
                </div>
              </div>
            `;
          },
          positioner: function(labelWidth, labelHeight, point) {
            const chart = this.chart;
            const plotLeft = chart.plotLeft;
            const plotTop = chart.plotTop;
            const plotWidth = chart.plotWidth;
            const plotHeight = chart.plotHeight;
            
            let x = point.plotX + plotLeft - labelWidth / 2;
            let y = point.plotY + plotTop - labelHeight - 10;
            
            // Keep tooltip within chart bounds
            if (x < plotLeft) x = plotLeft;
            if (x + labelWidth > plotLeft + plotWidth) x = plotLeft + plotWidth - labelWidth;
            if (y < plotTop) y = point.plotY + plotTop + 10;
            
            return { x, y };
          }
        },
        responsive: {
          rules: [
            {
              condition: {
                maxWidth: 500
              },
              chartOptions: {
                xAxis: {
                  labels: {
                    rotation: -45,
                    style: {
                      fontSize: '8px'
                    },
                    step: null,
                    overflow: 'justify',
                    y: 35
                  }
                },
                yAxis: {
                  labels: {
                    style: {
                      fontSize: '10px'
                    }
                  },
                  title: {
                    style: {
                      fontSize: '12px'
                    }
                  }
                },
                plotOptions: {
                  line: {
                    marker: {
                      radius: 3
                    }
                  }
                }
              }
            }
          ]
        }
      });

      // Store chart instances safely
      chartInstanceRef.current = chart;
      if (chartRef.current) {
        (chartRef.current as any).highchartsChart = chart;
      }
      
      // IMPORTANT: Store the zoom reset function to avoid recreation issues
      if (chart && chart.showResetZoom) {
        chart.oldShowResetZoom = chart.showResetZoom;
      }

    }).catch((error) => {
      console.error('Failed to load Highcharts:', error);
    });

    return () => {
      safeDestroySECChart(chartRef, chartInstanceRef.current);
      chartInstanceRef.current = null;
    };
  }, [
    // FIXED: Minimize dependencies to prevent recreation during zoom
    generateChartData, 
    generateRealisticData, 
    lastUpdated, 
    selectedPeriodicity, 
    selectedSECMachine, 
    dataLabelsEnabled, 
    legendsEnabled, 
    gradientEnabled,
    filterDataToCurrent
  ]);

  // Handle click outside to close SEC dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (secDropdownRef.current && !secDropdownRef.current.contains(event.target as Node)) {
        setIsSECDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleSECDropdown = () => {
    setIsSECDropdownOpen(!isSECDropdownOpen);
  };

  const selectSECOption = (value: string) => {
    setSelectedSECMachine(value);
    setIsSECDropdownOpen(false);
  };

  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0 h-[402px]">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[16px] relative w-full h-[402px]">
          {/* Header */}
          <div className="box-border content-stretch flex flex-row items-center justify-between p-0 relative shrink-0 w-full">
            <div className="relative inline-block" ref={secDropdownRef}>
              <div 
                className={`font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[28px] text-[#2f4256] text-[20px] tracking-[0.03px] m-0 p-[10px_30px_10px_10px] bg-white cursor-pointer relative min-w-[280px] transition-all duration-200 ${isSECDropdownOpen ? 'open' : ''}`}
                style={{ 
                  fontVariationSettings: "'CTGR' 0, 'wdth' 100",
                  fontWeight: 'bold'
                }}
                onClick={toggleSECDropdown}
              >
                {SEC_MACHINE_OPTIONS.find(option => option.value === selectedSECMachine)?.label}
                <span 
                  className={`absolute right-[10px] top-1/2 transform -translate-y-1/2 transition-transform duration-200 ${isSECDropdownOpen ? 'content-[\'▲\']' : 'content-[\'▼\']'}`}
                >
                  {isSECDropdownOpen ? '▲' : '▼'}
                </span>
              </div>
              {isSECDropdownOpen && (
                <div className="absolute top-full left-0 right-0 bg-white border border-[#ccc] z-[1000] block">
                  {SEC_MACHINE_OPTIONS.map((option) => (
                    <div
                      key={option.value}
                      className="p-[10px] cursor-pointer hover:bg-[#f0f0f0] font-['Noto_Sans:Medium',_sans-serif] font-medium text-[#2f4256] text-[16px]"
                      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      onClick={() => selectSECOption(option.value)}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="box-border content-stretch flex flex-row gap-1 items-center justify-end p-0 relative shrink-0">
              <div className="bg-[#ffffff] overflow-clip relative shrink-0 size-7">
                <Info />
              </div>
              <div className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7">
                <Settings 
                  onDataLabelsChange={setDataLabelsEnabled}
                  onLegendsChange={setLegendsEnabled}
                  onGradientChange={setGradientEnabled}
                  dataLabelsEnabled={dataLabelsEnabled}
                  legendsEnabled={legendsEnabled}
                  gradientEnabled={gradientEnabled}
                  chartId="sec"
                />
              </div>
              <div className="bg-[#ffffff] overflow-clip relative shrink-0 size-7">
                <div className="absolute left-1 overflow-clip rounded size-5 top-1">
                  <div className="absolute box-border content-stretch flex flex-col gap-[11px] items-end justify-start left-1/2 p-0 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%]">
                    <Menu />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div ref={chartRef} className="w-full h-[270px]" />

          {/* Custom Legend - Only show when chart legends are disabled */}
          {!legendsEnabled && (
            <div className="flex flex-row gap-2 items-center justify-center p-0 pl-2 relative shrink-0 w-full">
              <div className="flex flex-row gap-2 items-center justify-center p-0 relative shrink-0">
                <div className="relative shrink-0 size-3">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 12 12"
                  >
                    <circle
                      cx="6"
                      cy="6"
                      fill="#473BA7"
                      r="6"
                    />
                  </svg>
                </div>
                <div
                  className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#5f5f5f] text-[16px] text-left text-nowrap tracking-[0.5px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[16px] whitespace-pre m-0">
                    SEC
                  </p>
                </div>
                <div className="absolute h-0 left-[-3px] top-2 w-[18px]">
                  <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
                    <svg
                      className="block size-full"
                      fill="none"
                      preserveAspectRatio="none"
                      viewBox="0 0 22 2"
                    >
                      <line
                        stroke="#473BA7"
                        strokeWidth="2"
                        x2="22"
                        y1="1"
                        y2="1"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const MACHINE_OPTIONS = [
  { value: 'B IMM 1300 TA', label: 'B IMM 1300 TA Energy Consumption' },
  { value: 'B IMM 2000T KM', label: 'B IMM 2000T KM Energy Consumption' },
  { value: 'B IMM 2300 TA ENGEL', label: 'B IMM 2300 TA ENGEL Energy Consumption' },
  { value: 'B IMM 2300 TB KM', label: 'B IMM 2300 TB KM Energy Consumption' },
  { value: 'B KTX IMG', label: 'B KTX IMG Energy Consumption' }
];

// Machine consumption proportions as percentage of total consumption
const MACHINE_CONSUMPTION_PROPORTIONS = {
  'B IMM 1300 TA': 0.195,      // 19.5% of total consumption
  'B IMM 2000T KM': 0.260,     // 26.0% of total consumption  
  'B IMM 2300 TA ENGEL': 0.237, // 23.7% of total consumption
  'B IMM 2300 TB KM': 0.221,   // 22.1% of total consumption
  'B KTX IMG': 0.279            // 27.9% of total consumption
};

const MACHINE_DATA = {
  'B IMM 1300 TA': [76, 119, 180, 77, 71, 144, 50, 176, 148, 77, 200, 130],
  'B IMM 2000T KM': [95, 145, 165, 88, 92, 156, 73, 189, 134, 89, 178, 142],
  'B IMM 2300 TA ENGEL': [112, 138, 172, 94, 85, 149, 67, 183, 156, 95, 192, 125],
  'B IMM 2300 TB KM': [89, 127, 158, 82, 78, 139, 58, 171, 143, 86, 185, 138],
  'B KTX IMG': [103, 134, 163, 91, 88, 152, 71, 179, 147, 92, 188, 133]
};

function EnergyConsumptionBarChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const [selectedMachine, setSelectedMachine] = useState('B IMM 1300 TA');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dataLabelsEnabled, setDataLabelsEnabled] = useState(false);
  const [legendsEnabled, setLegendsEnabled] = useState(false);
  const [gradientEnabled, setGradientEnabled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { selectedDuration, selectedPeriodicity, generateRealisticData, generateChartData, lastUpdated, filterDataToCurrent } = useTimeContext();

  // Helper function to get machine total consumption for Today from the main dashboard
  const getMachineTotalForToday = (machineName: string) => {
    if (selectedDuration === 'Today') {
      const totalConsumptionData = generateRealisticData('consumption');
      const totalConsumptionStr = totalConsumptionData.current.replace(/,/g, '');
      const totalConsumption = parseInt(totalConsumptionStr, 10);
      const machineProportion = MACHINE_CONSUMPTION_PROPORTIONS[machineName] || 0.2;
      return Math.round(totalConsumption * machineProportion);
    }
    return null;
  };

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const selectOption = (value: string) => {
    setSelectedMachine(value);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    if (!chartRef.current) return;

    let chart: any = null;
    
    // Clean up any existing chart before creating new one
    if (chartRef.current.querySelector('.highcharts-container')) {
      const existingChart = (window as any).Highcharts?.charts?.find((c: any) => 
        c && c.container === chartRef.current
      );
      if (existingChart) {
        existingChart.destroy();
      }
    }

    // Import Highcharts dynamically
    import('highcharts').then(async (Highcharts) => {
      if (!chartRef.current) return;

      // Use the enhanced chart data generation from TimeContext
      const chartData = generateChartData();
      const { categories, dataPoints, timeUnit } = chartData;
      
      const generateCategoriesAndData = () => {
        
        // Generate data arrays that match the dashboard totals EXACTLY
        let data: number[] = [];
        
        if (selectedDuration === 'Today' || selectedDuration === 'Yesterday') {
          // Get total consumption from TimeContext (matches dashboard)
          const totalConsumptionData = generateRealisticData('consumption');
          const totalConsumptionStr = totalConsumptionData.current.replace(/,/g, '');
          const totalConsumption = parseInt(totalConsumptionStr, 10);
          
          // Calculate this machine's portion based on its proportion
          const machineProportion = MACHINE_CONSUMPTION_PROPORTIONS[selectedMachine] || 0.2;
          const machineTotal = Math.round(totalConsumption * machineProportion);
          
          // Generate data based on periodicity with deterministic values
          if (selectedPeriodicity === 'Hourly') {
            // Distribute machine total across hours with realistic patterns
            const hourlyPattern = [
              0.03, 0.025, 0.02, 0.02, 0.025, 0.04,  // 00-05: Low overnight
              0.06, 0.08, 0.09, 0.085, 0.075, 0.08,   // 06-11: Morning ramp-up
              0.075, 0.08, 0.085, 0.075, 0.065, 0.055, // 12-17: Afternoon peak
              0.045, 0.04, 0.035, 0.03, 0.028, 0.025   // 18-23: Evening wind-down
            ];
            
            // First pass: calculate base values with deterministic variance
            data = Array.from({ length: dataPoints }, (_, i) => {
              const patternIndex = i % hourlyPattern.length;
              const baseValue = machineTotal * hourlyPattern[patternIndex];
              // Use deterministic variance based on lastUpdated and index
              const seedValue = Math.floor(lastUpdated / 60000) + i;
              const variance = 0.9 + (Math.sin(seedValue * 0.4321) * 0.5 + 0.5) * 0.2;
              return Math.round(baseValue * variance);
            });
          } else {
            // For other periodicities, distribute evenly with deterministic variance
            const baseValue = machineTotal / dataPoints;
            data = Array.from({ length: dataPoints }, (_, i) => {
              const seedValue = Math.floor(lastUpdated / 60000) + i;
              const variance = 0.8 + (Math.sin(seedValue * 0.5432) * 0.5 + 0.5) * 0.4;
              return Math.round(baseValue * variance);
            });
          }
          
          // Ensure total matches exactly
          let currentSum = data.reduce((sum, val) => sum + val, 0);
          const difference = machineTotal - currentSum;
          
          if (difference !== 0) {
            const maxIndex = data.indexOf(Math.max(...data));
            data[maxIndex] = Math.max(0, data[maxIndex] + difference);
          }
        } else {
          // For other durations, use deterministic logic
          const originalData = MACHINE_DATA[selectedMachine] || MACHINE_DATA['B IMM 1300 TA'];
          const baseValue = originalData.reduce((sum, val) => sum + val, 0) / originalData.length;
          
          data = Array.from({ length: dataPoints }, (_, i) => {
            const seedValue = Math.floor(lastUpdated / 60000) + i;
            const variance = 0.8 + (Math.sin(seedValue * 0.6543) * 0.5 + 0.5) * 0.4;
            return Math.round(baseValue / dataPoints * variance * dataPoints);
          });
        }
        
        return { data };
      };

      // Apply real-time filtering to column chart data
      const { data: filteredData } = (() => {
        const { data } = generateCategoriesAndData();
        return filterDataToCurrent(data, categories);
      })();

      // Create gradient definition for columns
      const columnColor = gradientEnabled ? {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
          [0, '#FF823F'],
          [0.5, '#FF9F5F'],
          [1, '#FFBC7F']
        ]
      } : '#FF823F';
      
      try {
        chart = Highcharts.default.chart(chartRef.current, {
          accessibility: {
            enabled: false,
          },
          chart: {
            type: 'column',
            backgroundColor: 'transparent',
            height: 320,
            spacingTop: 20,
            spacingRight: 20,
            spacingBottom: legendsEnabled ? 80 : 50,
            spacingLeft: 0,
            animation: {
              duration: 1000
            },
            reflow: true,
            style: {
              fontFamily: 'Noto Sans, sans-serif'
            },
            zoomType: 'xy',
            scrollablePlotArea: selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes' ? {
              minWidth: Math.max(800, categories.length * 50),
              scrollPositionX: 0
            } : undefined,
            resetZoomButton: {
              theme: {
                fill: '#2764a8',
                stroke: '#2764a8',
                r: 3,
                style: {
                  color: 'white',
                  fontSize: '12px'
                }
              },
              position: {
                align: 'right',
                verticalAlign: 'top',
                x: -10,
                y: 10
              }
            }
          },
        title: {
          text: undefined,
        },
        subtitle: {
          text: undefined,
        },
        xAxis: {
          categories: categories,
          min: 0,
          max: Math.max(0, categories.length - 1),
          labels: {
            style: {
              color: '#333333',
              fontSize: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? '12px' : '11px',
              fontFamily: 'Noto Sans, sans-serif',
            },
            rotation: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? 0 : 
                     categories.length > 24 ? -45 : 0,
            step: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? 1 : 
                  categories.length > 50 ? 2 : 1
          },
          title: {
            text: `Time (${timeUnit})`,
            style: {
              color: '#707070',
              fontSize: '12px',
              fontFamily: 'Noto Sans, sans-serif'
            }
          },
          lineColor: '#CCCCCC',
          tickColor: '#CCCCCC',
          crosshair: {
            width: 1,
            color: '#cccccc',
            dashStyle: 'Dash'
          }
        },
        yAxis: {
          title: {
            text: `Energy Consumption (kWh per ${timeUnit})`,
            style: {
              color: '#707070',
              fontSize: '14px',
              fontFamily: 'Noto Sans, sans-serif',
            },
          },
          labels: {
            style: {
              color: '#707070',
              fontSize: '12px',
              fontFamily: 'Noto Sans, sans-serif',
            },
            formatter: function() {
              return this.value + ' kWh';
            }
          },
          gridLineColor: '#CCCCCC',
          gridLineWidth: 1,
          min: 0,
          max: 250,
          tickInterval: 50,
          crosshair: {
            width: 1,
            color: '#cccccc',
            dashStyle: 'Dash'
          },
          plotLines: [
            {
              color: '#FF0000',
              width: 2,
              value: 150,
              dashStyle: 'Dash',
              zIndex: 2,
              label: {
                text: 'Alert Threshold (150)',
                align: 'right',
                style: {
                  color: '#FF0000',
                  fontSize: '10px',
                  fontWeight: 'bold'
                },
                x: -10,
                y: -5
              }
            },
            {
              color: '#0066FF',
              width: 2,
              value: 120,
              dashStyle: 'Dot',
              zIndex: 2,
              label: {
                text: 'Target (120)',
                align: 'right',
                style: {
                  color: '#0066FF',
                  fontSize: '10px',
                  fontWeight: 'bold'
                },
                x: -10,
                y: 15
              }
            },
          ],
        },
        legend: {
          enabled: legendsEnabled,
          layout: 'horizontal',
          align: 'center',
          verticalAlign: 'bottom',
          y: -10,
          itemStyle: {
            color: '#5f5f5f',
            fontSize: '12px',
            fontFamily: 'Noto Sans, sans-serif'
          },
          symbolHeight: 12,
          symbolWidth: 18
        },
        plotOptions: {
          column: {
            borderWidth: 0,
            groupPadding: 0.2,
            pointPadding: 0.05,
            color: columnColor,
            animation: {
              duration: 1500
            },
            states: {
              hover: {
                color: '#FF9F5F',
                brightness: 0.1
              }
            },
            dataLabels: {
              enabled: dataLabelsEnabled,
              rotation: 270,
              inside: true,
              style: {
                color: 'white',
                fontWeight: 'bold',
                fontSize: '11px',
                textOutline: '1px contrast',
                fontFamily: 'Noto Sans, sans-serif',
              },
              y: -5,
              format: '{y} kWh',
              backgroundColor: 'rgba(0, 0, 0, 0.1)',
              borderRadius: 2,
              padding: 2
            }
          },
        },
        series: [
          {
            name: `Energy Consumption (kWh per ${timeUnit})`,
            type: 'column',
            data: filteredData,
            color: columnColor,
            showInLegend: legendsEnabled
          },
        ],
        credits: {
          enabled: false,
        },
        exporting: {
          enabled: false
        },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#FF823F',
          borderRadius: 8,
          borderWidth: 2,
          shadow: {
            color: 'rgba(0, 0, 0, 0.3)',
            width: 5,
            offsetX: 2,
            offsetY: 2
          },
          style: {
            fontSize: '12px',
            fontFamily: 'Noto Sans, sans-serif'
          },
          formatter: function() {
            const value = this.y;
            let status = '';
            let statusColor = '';
            
            if (value <= 120) {
              status = 'Excellent';
              statusColor = '#00A251';
            } else if (value <= 150) {
              status = 'Warning';
              statusColor = '#FF823F';
            } else {
              status = 'Critical';
              statusColor = '#D92D20';
            }
            
            // Add machine total for Today view
            const machineTotal = getMachineTotalForToday(selectedMachine);
            const totalInfo = machineTotal ? 
              `<div style="font-size: 10px; color: #666; margin-top: 4px; border-top: 1px solid #eee; padding-top: 4px;">
                <strong>Today's Total:</strong> ${machineTotal.toLocaleString()} kWh
              </div>` : '';
            
            // Format the category display based on the period
            let categoryDisplay = this.x;
            if (selectedDuration.includes('Month')) {
              // For month views, show full date format in tooltip
              const currentDate = new Date();
              const currentMonth = selectedDuration === 'This Month' ? currentDate.getMonth() : currentDate.getMonth() - 1;
              const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
              categoryDisplay = `${this.x} ${monthNames[currentMonth]}`;
            }
            
            return `
              <div style="padding: 8px;">
                <div style="font-weight: bold; margin-bottom: 4px; color: #FF823F;">
                  ${categoryDisplay}
                </div>
                <div style="margin-bottom: 4px;">
                  <span style="color: #FF823F;">■</span> 
                  <strong>Energy:</strong> ${value} kWh
                </div>
                <div style="font-size: 11px; color: ${statusColor}; font-weight: bold;">
                  Status: ${status}
                </div>
                <div style="font-size: 10px; color: #666; margin-top: 4px;">
                  Target: 120 kWh | Alert: 150 kWh
                </div>
                ${totalInfo}
              </div>
            `;
          },
          positioner: function(labelWidth, labelHeight, point) {
            const chart = this.chart;
            const plotLeft = chart.plotLeft;
            const plotTop = chart.plotTop;
            const plotWidth = chart.plotWidth;
            const plotHeight = chart.plotHeight;
            
            let x = point.plotX + plotLeft - labelWidth / 2;
            let y = point.plotY + plotTop - labelHeight - 10;
            
            // Keep tooltip within chart bounds
            if (x < plotLeft) x = plotLeft;
            if (x + labelWidth > plotLeft + plotWidth) x = plotLeft + plotWidth - labelWidth;
            if (y < plotTop) y = point.plotY + plotTop + 10;
            
            return { x, y };
          }
        }
      });
      
      } catch (error) {
        console.error('Error creating Highcharts chart:', error);
      }
    }).catch((error) => {
      console.error('Failed to load Highcharts:', error);
    });

    return () => {
      if (chart) {
        try {
          chart.destroy();
        } catch (error) {
          console.warn('Error destroying energy consumption chart:', error);
        }
      }
    };
  }, [selectedMachine, dataLabelsEnabled, legendsEnabled, gradientEnabled, selectedDuration, selectedPeriodicity, generateRealisticData, generateChartData, lastUpdated]);

  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0 h-[402px]">
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[16px] relative w-full h-[402px]">
          {/* Header */}
          <div className="box-border content-stretch flex flex-row items-center justify-between p-0 relative shrink-0 w-full">
            <div className="relative inline-block" ref={dropdownRef}>
              <p 
                className={`font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[28px] text-[#2f4256] text-[20px] tracking-[0.03px] m-0 p-[10px_30px_10px_10px] border border-[#ccc] bg-white cursor-pointer relative min-w-[320px] transition-all duration-200 ${isDropdownOpen ? 'open' : ''}`}
                style={{ 
                  fontVariationSettings: "'CTGR' 0, 'wdth' 100",
                  fontWeight: 'bold'
                }}
                onClick={toggleDropdown}
              >
                {MACHINE_OPTIONS.find(option => option.value === selectedMachine)?.label}
                <span 
                  className={`absolute right-[10px] top-1/2 transform -translate-y-1/2 transition-transform duration-200 ${isDropdownOpen ? 'content-[\'▲\']' : 'content-[\'▼\']'}`}
                >
                  {isDropdownOpen ? '▲' : '▼'}
                </span>
              </p>
              {isDropdownOpen && (
                <div className="absolute top-full left-0 right-0 bg-white border border-[#ccc] z-[1000] block">
                  {MACHINE_OPTIONS.map((option) => (
                    <div
                      key={option.value}
                      className="p-[10px] cursor-pointer hover:bg-[#f0f0f0] font-['Noto_Sans:Medium',_sans-serif] font-medium text-[#2f4256] text-[16px]"
                      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      onClick={() => selectOption(option.value)}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="box-border content-stretch flex flex-row gap-1 items-center justify-end p-0 relative shrink-0">
              <div className="bg-[#ffffff] overflow-clip relative shrink-0 size-7">
                <Info />
              </div>
              <div className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7">
                <Settings 
                  onDataLabelsChange={setDataLabelsEnabled}
                  onLegendsChange={setLegendsEnabled}
                  onGradientChange={setGradientEnabled}
                  dataLabelsEnabled={dataLabelsEnabled}
                  legendsEnabled={legendsEnabled}
                  gradientEnabled={gradientEnabled}
                  chartId="energy"
                />
              </div>
              <div className="bg-[#ffffff] overflow-clip relative shrink-0 size-7">
                <div className="absolute left-1 overflow-clip rounded size-5 top-1">
                  <div className="absolute box-border content-stretch flex flex-col gap-[11px] items-end justify-start left-1/2 p-0 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%]">
                    <Menu />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div 
            ref={chartRef} 
            className="w-full h-[270px]"
            style={{ 
              width: '100%', 
              height: '270px', 
              position: 'relative',
              overflow: 'hidden'
            }} 
          />

          {/* Custom Legend - Only show when chart legends are disabled */}
          {!legendsEnabled && (
            <div className="flex flex-row gap-2 items-center justify-center p-0 pl-2 relative shrink-0 w-full">
              <div className="flex flex-row gap-2 items-center justify-center p-0 relative shrink-0">
                <div className="relative shrink-0 size-3">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 12 12"
                  >
                    <rect
                      x="0"
                      y="0"
                      width="12"
                      height="12"
                      fill="#FF823F"
                    />
                  </svg>
                </div>
                <div
                  className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#5f5f5f] text-[16px] text-left text-nowrap tracking-[0.5px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[16px] whitespace-pre m-0">
                    Energy Consumption
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DashboardCharts() {
  return (
    <div className="box-border content-stretch flex flex-col lg:flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
      <SECLineChart />
      <EnergyConsumptionBarChart />
    </div>
  );
}