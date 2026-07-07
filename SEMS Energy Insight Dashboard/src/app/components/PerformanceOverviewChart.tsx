import { useEffect, useRef } from 'react';
import svgPaths from "../imports/svg-199ejjnzd9";
import { useTimeContext } from './TimeContext';

// Figma imported components
function Settings() {
  return (
    <div
      className="absolute left-1/2 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="settings"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="settings">
          <mask
            height="20"
            id="mask0_87_1180"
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
          <g mask="url(#mask0_87_1180)">
            <path
              d={svgPaths.p33b0ea00}
              fill="var(--fill-0, #434343)"
              id="settings_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Component232() {
  return (
    <div
      className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7"
      data-name="Component 232"
    >
      <Settings />
    </div>
  );
}

function Menu() {
  return (
    <div className="relative shrink-0 size-5" data-name="menu">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="menu">
          <mask
            height="20"
            id="mask0_87_1170"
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
          <g mask="url(#mask0_87_1170)">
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

function Frame427319071() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[11px] items-end justify-start left-1/2 p-0 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%]">
      <Menu />
    </div>
  );
}

function Frame427319072() {
  return (
    <div className="absolute left-1 overflow-clip rounded size-5 top-1">
      <Frame427319071 />
    </div>
  );
}

function Frame427319205() {
  return (
    <div className="bg-[#ffffff] overflow-clip relative shrink-0 size-7">
      <Frame427319072 />
    </div>
  );
}

function Frame427319094() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-end p-0 relative shrink-0">
      <Component232 />
      <Frame427319205 />
    </div>
  );
}

function Frame2609010() {
  return (
    <div className="box-border content-stretch flex flex-row items-center justify-between p-0 relative shrink-0 w-full">
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#333333] text-[20px] text-left text-nowrap tracking-[0.03px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[28px] whitespace-pre">
          Performance Overview
        </p>
      </div>
      <Frame427319094 />
    </div>
  );
}

function Frame622() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start p-0 relative shrink-0">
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
            fill="var(--fill-0, #4A3DAD)"
            id="Ellipse 16"
            r="6"
          />
        </svg>
      </div>
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#5f5f5f] text-[16px] text-left text-nowrap tracking-[0.5px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[24px] whitespace-pre">{`Machine Utilization `}</p>
      </div>
    </div>
  );
}

function Frame669() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0">
      <Frame622 />
    </div>
  );
}

function Frame2609120() {
  return (
    <div className="box-border content-stretch flex flex-row gap-10 items-start justify-center p-0 relative shrink-0">
      <Frame669 />
    </div>
  );
}

function Frame427319010() {
  return (
    <div className="box-border content-stretch flex flex-row gap-6 items-start justify-start p-0 relative shrink-0">
      <Frame2609120 />
    </div>
  );
}

function Group619() {
  return (
    <div className="h-2.5 relative shrink-0 w-[18px]">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 10"
      >
        <g id="Group 619">
          <circle
            cx="9"
            cy="5"
            fill="var(--fill-0, #FE6612)"
            id="Ellipse 16"
            r="5"
          />
          <path
            d="M0 5H18"
            id="Vector 27"
            stroke="var(--stroke-0, #FE6612)"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function Frame623() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start p-0 relative shrink-0">
      <Group619 />
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#5f5f5f] text-[16px] text-left text-nowrap tracking-[0.5px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[24px] whitespace-pre">
          Idle Hours
        </p>
      </div>
    </div>
  );
}

function Frame670() {
  return (
    <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0">
      <Frame623 />
    </div>
  );
}

function Frame2609122() {
  return (
    <div className="box-border content-stretch flex flex-row gap-10 items-start justify-center p-0 relative shrink-0">
      <Frame670 />
    </div>
  );
}

function Frame427319026() {
  return (
    <div className="box-border content-stretch flex flex-row gap-6 items-start justify-start p-0 relative shrink-0">
      <Frame2609122 />
    </div>
  );
}

function Frame427319023() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[18.6px] items-center justify-center p-0 relative shrink-0 w-full">
      <Frame427319010 />
      <Frame427319026 />
    </div>
  );
}

function Frame427319378() {
  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col gap-0.5 items-center justify-center p-0 relative shrink-0 w-full">
      <Frame427319023 />
    </div>
  );
}

interface PerformanceOverviewChartProps {
  className?: string;
}

export default function PerformanceOverviewChart({ className }: PerformanceOverviewChartProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const { generateChartData, generateRealisticData, selectedPeriodicity, lastUpdated, filterDataToCurrent } = useTimeContext();

  useEffect(() => {
    if (!chartRef.current) return;

    let chart: any = null;

    const chartData = generateChartData();
    const { categories, dataPoints, timeUnit } = chartData;
    
    // Generate realistic performance data based on time context
    const runHoursData = generateRealisticData('runHours');
    const idleHoursData = generateRealisticData('idleHours');
    
    // Generate machine utilization data (production hours) with deterministic behavior
    const fullMachineUtilizationData = Array.from({ length: dataPoints }, (_, i) => {
      const baseUtilization = 18; // 18 hours average per day
      const seedValue = Math.floor(lastUpdated / 60000) + i;
      
      switch (selectedPeriodicity) {
        case '15 Minutes':
        case '30 Minutes':
          // Sub-hourly: 0-1 utilization per interval
          return Math.sin(seedValue * 0.1111) > 0.3 ? 1 : 0;
        case 'Hourly':
          // Hourly: 0-1 utilization per hour
          const hour = i % 24;
          return hour >= 8 && hour <= 18 ? (Math.sin(seedValue * 0.2222) > 0.2 ? 1 : 0) : 0;
        case 'Daily':
        case 'Weekly':
        case 'Monthly':
          const timeVariation = Math.sin((i / dataPoints) * Math.PI * 2) * 0.2;
          const randomVariation = (Math.sin(seedValue * 0.3333) * 0.5) * 0.3;
          return Math.max(14, Math.min(22, baseUtilization + (timeVariation + randomVariation) * 5));
      }
    });
    
    // Generate idle hours data with deterministic behavior
    const fullIdleHoursValues = Array.from({ length: dataPoints }, (_, i) => {
      const baseIdle = 6; // 6 hours idle per day
      const seedValue = Math.floor(lastUpdated / 60000) + i;
      
      switch (selectedPeriodicity) {
        case '15 Minutes':
        case '30 Minutes':
          // Sub-hourly: 0-1 idle per interval
          return fullMachineUtilizationData[i] === 0 ? 1 : 0;
        case 'Hourly':
          // Hourly: inverse of utilization
          return fullMachineUtilizationData[i] === 0 ? 1 : 0;
        case 'Daily':
        case 'Weekly':
        case 'Monthly':
          const timeVariation = Math.sin((i / dataPoints) * Math.PI * 2) * 0.15;
          const randomVariation = (Math.sin(seedValue * 0.4444) * 0.5) * 0.2;
          return Math.max(2, Math.min(10, baseIdle + (timeVariation + randomVariation) * 3));
      }
    });

    // Apply real-time filtering to only show data up to current time
    const { data: machineUtilizationData, categories: filteredCategories } = filterDataToCurrent(fullMachineUtilizationData, categories);
    const { data: idleHoursValues } = filterDataToCurrent(fullIdleHoursValues, categories);

    // Import Highcharts dynamically
    import('highcharts').then((Highcharts) => {
      if (!chartRef.current) return;

      chart = Highcharts.default.chart(chartRef.current, {
        accessibility: {
          enabled: false,
        },
        chart: {
          type: 'column',
          backgroundColor: 'transparent',
          height: 350,
          margin: [20, 80, 60, 80],
          style: {
            fontFamily: 'Noto Sans, sans-serif'
          },
          scrollablePlotArea: selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes' ? {
            minWidth: Math.max(800, filteredCategories.length * 50),
            scrollPositionX: 1
          } : undefined
        },
        title: {
          text: ''
        },
        xAxis: {
          categories: filteredCategories,
          min: 0,
          max: Math.max(0, filteredCategories.length - 1),
          labels: {
            style: {
              color: '#333333',
              fontSize: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? '12px' : '12px',
              fontFamily: 'Noto Sans, sans-serif'
            },
            rotation: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? 0 : 0,
            step: (selectedPeriodicity === 'Hourly' || selectedPeriodicity === '15 Minutes' || selectedPeriodicity === '30 Minutes') ? 1 : 1
          },
          lineColor: '#CCCCCC',
          tickLength: 0,
          title: {
            text: `Time (${timeUnit})`,
            style: {
              color: '#707070',
              fontSize: '12px',
              fontFamily: 'Noto Sans, sans-serif'
            }
          }
        },
        yAxis: [{
          title: {
            text: 'Production Hours',
            rotation: 270,
            style: {
              color: '#707070',
              fontSize: '16px',
              fontFamily: 'Noto Sans, sans-serif'
            }
          },
          labels: {
            style: {
              color: '#333333',
              fontSize: '12px'
            }
          },
          gridLineColor: '#CCCCCC',
          max: 5,
          min: 0
        }, {
          title: {
            text: 'Idle Hours',
            rotation: 90,
            style: {
              color: '#5f5f5f',
              fontSize: '12.8px',
              fontFamily: 'Noto Sans, sans-serif'
            }
          },
          labels: {
            style: {
              color: '#5f5f5f',
              fontSize: '12px'
            }
          },
          opposite: true,
          max: 2.5,
          min: 0
        }],
        legend: {
          enabled: false
        },
        plotOptions: {
          column: {
            pointPadding: 0.1,
            borderWidth: 0,
            groupPadding: 0.1
          },
          line: {
            marker: {
              enabled: true,
              radius: 4.5,
              symbol: 'circle'
            }
          }
        },
        series: [{
          name: 'Machine Utilization',
          type: 'column',
          data: machineUtilizationData,
          color: '#4A3DAD',
          yAxis: 0
        }, {
          name: 'Idle Hours',
          type: 'line',
          data: idleHoursValues,
          color: '#FE6612',
          yAxis: 1,
          marker: {
            fillColor: '#FE6612',
            radius: 4.5
          },
          lineWidth: 2
        }],
        credits: {
          enabled: false
        },
        tooltip: {
          shared: true,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          borderColor: '#CCCCCC',
          borderRadius: 8,
          shadow: true,
          style: {
            fontSize: '12px',
            fontFamily: 'Noto Sans, sans-serif'
          }
        }
      });
    }).catch((error) => {
      console.error('Failed to load Highcharts:', error);
    });

    return () => {
      if (chart) {
        chart.destroy();
      }
    };
  }, [generateChartData, generateRealisticData, selectedPeriodicity, lastUpdated]);

  return (
    <div
      className={`bg-[#ffffff] relative rounded-lg size-full ${className || ''}`}
      data-name="Performance Overview"
    >
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-5 items-center justify-start overflow-clip p-[16px] relative size-full">
          <Frame2609010 />
          <div className="relative w-full flex-1">
            <div ref={chartRef} className="w-full h-full" />
          </div>
          <Frame427319378 />
        </div>
      </div>
    </div>
  );
}