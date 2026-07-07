import { useEffect, useRef, useState } from "react";
import svgPaths from "../imports/svg-fevaqt9rjt";
import Frame427319390 from "../imports/Frame427319390";
import { useTimeContext } from "./TimeContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const PERFORMANCE_MACHINE_OPTIONS = [
  {
    value: "B IMM 1300 TA",
    label: "B IMM 1300 TA Performance Overview",
  },
  {
    value: "B IMM 2000T KM",
    label: "B IMM 2000T KM Performance Overview",
  },
  {
    value: "B IMM 2300 TA ENGEL",
    label: "B IMM 2300 TA ENGEL Performance Overview",
  },
  {
    value: "B IMM 2300 TB KM",
    label: "B IMM 2300 TB KM Performance Overview",
  },
  {
    value: "B KTX IMG",
    label: "B KTX IMG Performance Overview",
  },
];

const PERFORMANCE_MACHINE_DATA = {
  "B IMM 1300 TA": {
    utilization: [
      2.8, 4.9, 3.2, 2.5, 3.4, 3.9, 2.1, 3.3, 4.9, 4.1, 2.9,
      4.0,
    ],
    idle: [
      1.5, 2.4, 1.5, 1.8, 1.2, 2.6, 1.0, 2.5, 2.4, 1.9, 1.4,
      2.0,
    ],
    efficiency: 0.85, // Efficiency factor for this machine
    baseMultiplier: 1.0, // Base performance multiplier
    variance: 0.3, // How much variation this machine typically has
  },
  "B IMM 2000T KM": {
    utilization: [
      3.2, 4.1, 3.8, 2.9, 3.7, 4.2, 2.5, 3.6, 4.5, 3.8, 3.1,
      4.3,
    ],
    idle: [
      1.2, 2.1, 1.3, 1.5, 1.0, 2.3, 0.8, 2.2, 2.1, 1.6, 1.2,
      1.8,
    ],
    efficiency: 0.92,
    baseMultiplier: 1.15,
    variance: 0.25,
  },
  "B IMM 2300 TA ENGEL": {
    utilization: [
      3.0, 4.5, 3.5, 2.7, 3.5, 4.0, 2.3, 3.4, 4.7, 3.9, 3.0,
      4.1,
    ],
    idle: [
      1.4, 2.3, 1.4, 1.7, 1.1, 2.5, 0.9, 2.4, 2.3, 1.8, 1.3,
      1.9,
    ],
    efficiency: 0.88,
    baseMultiplier: 1.08,
    variance: 0.35,
  },
  "B IMM 2300 TB KM": {
    utilization: [
      2.9, 4.3, 3.3, 2.6, 3.3, 3.8, 2.2, 3.2, 4.6, 3.7, 2.8,
      3.9,
    ],
    idle: [
      1.3, 2.2, 1.4, 1.6, 1.1, 2.4, 0.9, 2.3, 2.2, 1.7, 1.3,
      1.9,
    ],
    efficiency: 0.90,
    baseMultiplier: 1.05,
    variance: 0.28,
  },
  "B KTX IMG": {
    utilization: [
      3.1, 4.2, 3.6, 2.8, 3.6, 4.1, 2.4, 3.5, 4.8, 4.0, 3.2,
      4.2,
    ],
    idle: [
      1.1, 2.0, 1.2, 1.4, 0.9, 2.2, 0.7, 2.1, 2.0, 1.5, 1.1,
      1.7,
    ],
    efficiency: 0.95,
    baseMultiplier: 1.22,
    variance: 0.20,
  },
};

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
            id="mask0_2_253"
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
          <g mask="url(#mask0_2_253)">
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

function ExportMenu({
  chartRef,
}: {
  chartRef?: React.RefObject<any>;
}) {
  const handleExport = (
    format: "png" | "jpeg" | "pdf" | "svg" | "print",
  ) => {
    if (!chartRef?.current) return;

    // Get the chart instance from the DOM element
    const chartElement = chartRef.current;
    const chart =
      chartElement?.highchartsChart ||
      (chartElement && (chartElement as any).chart);

    if (chart && typeof chart.exportChart === 'function') {
      switch (format) {
        case "png":
          chart.exportChart({
            type: "image/png",
            filename: "chart",
          });
          break;
        case "jpeg":
          chart.exportChart({
            type: "image/jpeg",
            filename: "chart",
          });
          break;
        case "pdf":
          chart.exportChart({
            type: "application/pdf",
            filename: "chart",
          });
          break;
        case "svg":
          chart.exportChart({
            type: "image/svg+xml",
            filename: "chart",
          });
          break;
        case "print":
          if (typeof chart.print === 'function') {
            chart.print();
          }
          break;
      }
    }
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <div
          className="relative shrink-0 size-5 cursor-pointer hover:opacity-75 transition-opacity flex items-center justify-center"
          data-name="export-menu"
          title="Export Chart"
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
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-40 z-[10000] bg-white shadow-lg rounded-md"
        sideOffset={5}
      >
        <DropdownMenuItem
          onClick={() => handleExport("png")}
          className="cursor-pointer"
        >
          <span>Export as PNG</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleExport("jpeg")}
          className="cursor-pointer"
        >
          <span>Export as JPEG</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleExport("pdf")}
          className="cursor-pointer"
        >
          <span>Export as PDF</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleExport("svg")}
          className="cursor-pointer"
        >
          <span>Export as SVG</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => handleExport("print")}
          className="cursor-pointer"
        >
          <span>Print Chart</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Safe chart destruction helper
const safeDestroyChart = (chartRef: React.RefObject<any>, chartInstance?: any) => {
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
    console.debug("Chart destruction warning:", error);
  }
};

function PerformanceOverviewChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<any>(null);
  const { generateChartData, generateRealisticData, lastUpdated, selectedDuration, filterDataToCurrent } = useTimeContext();
  const [selectedPerformanceMachine, setSelectedPerformanceMachine] = useState("B IMM 1300 TA");
  const [isPerformanceDropdownOpen, setIsPerformanceDropdownOpen] = useState(false);
  const performanceDropdownRef = useRef<HTMLDivElement>(null);

  // Handle click outside to close performance dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        performanceDropdownRef.current &&
        !performanceDropdownRef.current.contains(
          event.target as Node,
        )
      ) {
        setIsPerformanceDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, []);

  const togglePerformanceDropdown = () => {
    setIsPerformanceDropdownOpen(!isPerformanceDropdownOpen);
  };

  const selectPerformanceOption = (value: string) => {
    setSelectedPerformanceMachine(value);
    setIsPerformanceDropdownOpen(false);
  };

  useEffect(() => {
    if (!chartRef.current) return;

    import("highcharts")
      .then((Highcharts) => {
        if (!chartRef.current) return;

        // Use the time context chart data generation for proper time filtering
        const chartData = generateChartData();
        const { categories, dataPoints } = chartData;
        
        // Get machine-specific data
        const machineData = PERFORMANCE_MACHINE_DATA[selectedPerformanceMachine] || 
                           PERFORMANCE_MACHINE_DATA["B IMM 1300 TA"];
        
        // Generate realistic variation based on time context
        const consumptionData = generateRealisticData("consumption");
        const variationFactor = parseFloat(consumptionData.current.replace(/,/g, "")) / 8500; // Base factor

        // Create machine-specific seed for consistent but different patterns
        const machineHash = selectedPerformanceMachine.split('').reduce((acc, char) => 
          acc + char.charCodeAt(0), 0);
        const machineBaseSeed = machineHash * 0.001; // Convert to small decimal for seed variation

        // Generate utilization data based on machine's specific profile
        const fullUtilization = Array.from(
          { length: dataPoints },
          (_, i) => {
            // Use machine-specific pattern by incorporating machine data directly
            const basePattern = machineData.utilization[i % machineData.utilization.length];
            const seedValue = Math.floor(lastUpdated / 60000) + i + machineBaseSeed;
            
            // Machine-specific variance and timing patterns
            const timeVariance = Math.sin(seedValue * (0.1 + machineData.variance * 0.1)) * machineData.variance + 1;
            const machineVariance = Math.sin(seedValue * (0.2 + machineBaseSeed)) * 0.4 + 1;
            
            // Apply machine efficiency and base multiplier
            const scaledValue = basePattern * machineData.baseMultiplier * machineData.efficiency;
            const finalValue = scaledValue * (0.7 + variationFactor * 0.6) * timeVariance * machineVariance;
            
            return parseFloat(Math.max(0.3, Math.min(5.2, finalValue)).toFixed(2));
          }
        );
        
        // Generate idle hours data with inverse relationship to utilization
        const fullIdle = Array.from(
          { length: dataPoints },
          (_, i) => {
            const basePattern = machineData.idle[i % machineData.idle.length];
            const seedValue = Math.floor(lastUpdated / 60000) + i + machineBaseSeed + 100; // Offset seed for different pattern
            
            // Inverse efficiency relationship - less efficient machines have more idle time
            const efficiencyFactor = 2.0 - machineData.efficiency;
            const timeVariance = Math.sin(seedValue * (0.15 + machineData.variance * 0.08)) * machineData.variance + 1;
            const machineVariance = Math.cos(seedValue * (0.18 + machineBaseSeed)) * 0.3 + 1;
            
            const scaledValue = basePattern * efficiencyFactor * (1 / machineData.baseMultiplier);
            const finalValue = scaledValue * (0.8 + variationFactor * 0.4) * timeVariance * machineVariance;
            
            return parseFloat(Math.max(0.1, Math.min(3.0, finalValue)).toFixed(2));
          }
        );

        // Apply real-time filtering to only show data up to current time
        const { data: utilization, categories: filteredCategories } = filterDataToCurrent(fullUtilization, categories);
        const { data: idle } = filterDataToCurrent(fullIdle, categories);

        // Safely destroy existing chart
        safeDestroyChart(chartRef, chartInstanceRef.current);

        const chart = Highcharts.default.chart(chartRef.current, {
          accessibility: {
            enabled: false,
          },
          chart: {
            type: "column",
            backgroundColor: "transparent",
            height: 400,
            spacingTop: 10,
            spacingRight: 20,
            spacingBottom: 60,
            spacingLeft: 25,
          },
          title: {
            text: undefined,
          },
          tooltip: {
            shared: true,
            style: {
              fontFamily: "Noto Sans, sans-serif",
              fontSize: "14px",
            },
          },
          xAxis: {
            categories: filteredCategories,
            labels: {
              style: {
                color: "#333333",
                fontSize: "12px",
                fontFamily: "Noto Sans, sans-serif",
              },
              rotation:
                selectedDuration.includes("Month") &&
                filteredCategories.length > 15
                  ? -45
                  : 0,
              step:
                selectedDuration === "Today" ||
                selectedDuration === "Yesterday"
                  ? 2
                  : 1, // Show every 2nd hour for better readability
            },
            lineColor: "#CCCCCC",
            tickColor: "#CCCCCC",
          },
          yAxis: [
            {
              title: {
                text: `Production Hours${
                  selectedDuration === "Today" || selectedDuration === "Yesterday"
                    ? "/hour"
                    : selectedDuration.includes("Week")
                    ? "/day"
                    : selectedDuration.includes("Month")
                    ? "/day"
                    : "/month"
                }`,
                style: {
                  color: "#707070",
                  fontSize: "16px",
                  fontFamily: "Noto Sans, sans-serif",
                },
                rotation: 270,
              },
              labels: {
                style: {
                  color: "#707070",
                  fontSize: "12px",
                  fontFamily: "Noto Sans, sans-serif",
                },
              },
              gridLineColor: "#CCCCCC",
              min: 0,
              max: 5.5,
              tickInterval: 1,
            },
            {
              title: {
                text: `Idle Hours${
                  selectedDuration === "Today" || selectedDuration === "Yesterday"
                    ? "/hour"
                    : selectedDuration.includes("Week")
                    ? "/day"
                    : selectedDuration.includes("Month")
                    ? "/day"
                    : "/month"
                }`,
                style: {
                  color: "#5f5f5f",
                  fontSize: "12.8px",
                  fontFamily: "Noto Sans, sans-serif",
                },
                rotation: 90,
              },
              labels: {
                style: {
                  color: "#5f5f5f",
                  fontSize: "12px",
                  fontFamily: "Noto Sans, sans-serif",
                },
              },
              opposite: true,
              min: 0,
              max: 3.0,
              tickInterval: 0.5,
            },
          ],
          legend: {
            enabled: true,
            align: "center",
            verticalAlign: "bottom",
            layout: "horizontal",
            itemStyle: {
              color: "#5f5f5f",
              fontSize: "14px",
              fontFamily: "Noto Sans, sans-serif",
              fontWeight: "500",
              cursor: "pointer",
            },
            itemHoverStyle: {
              color: "#2764a8",
            },
            itemHiddenStyle: {
              color: "#cccccc",
              textDecoration: "line-through",
            },
            symbolRadius: 4,
            symbolHeight: 10,
            symbolWidth: 14,
            itemDistance: 25,
            margin: 15,
            padding: 8,
            useHTML: false,
            zIndex: 1000,
            floating: false,
          },
          plotOptions: {
            column: {
              borderWidth: 0,
              groupPadding: 0.2,
              pointPadding: 0.05,
              dataLabels: {
                enabled: false,
              },
            },
            line: {
              lineWidth: 2,
              states: {
                hover: {
                  lineWidth: 3,
                },
              },
              marker: {
                enabled: true,
                radius: 4,
                states: {
                  hover: {
                    radius: 6,
                  },
                },
              },
            },
          },
          series: [
            {
              name: "Machine Utilization",
              type: "column",
              data: utilization,
              color: "#4A3DAD",
              yAxis: 0,
            },
            {
              name: "Idle Hours",
              type: "line",
              data: idle,
              color: "#FE6612",
              yAxis: 1,
              lineWidth: 2,
              marker: {
                enabled: true,
                radius: 4,
                fillColor: "#FE6612",
              },
            },
          ],
          credits: {
            enabled: false,
          },
          exporting: {
            enabled: true,
            buttons: {
              contextButton: {
                enabled: false,
              },
            },
          },
        });

        // Store chart instances safely
        chartInstanceRef.current = chart;
        if (chartRef.current) {
          (chartRef.current as any).highchartsChart = chart;
        }
      })
      .catch((error) => {
        console.error("Failed to load Highcharts:", error);
      });

    return () => {
      safeDestroyChart(chartRef, chartInstanceRef.current);
      chartInstanceRef.current = null;
    };
  }, [selectedPerformanceMachine, generateChartData, generateRealisticData, lastUpdated, selectedDuration, filterDataToCurrent]);

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col gap-5 h-[450px] items-center justify-start overflow-clip p-[16px] relative rounded-lg shrink-0 w-full max-w-full">
      {/* Header */}
      <div className="box-border content-stretch flex flex-row items-center justify-between p-0 relative shrink-0 w-full">
        <div
          className="relative inline-block"
          ref={performanceDropdownRef}
        >
          <p
            className={`font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[28px] text-[#333333] text-[20px] tracking-[0.03px] m-0 p-[10px_30px_10px_10px] bg-white cursor-pointer relative min-w-[300px] ${isPerformanceDropdownOpen ? "open" : ""}`}
            style={{
              fontVariationSettings: "'CTGR' 0, 'wdth' 100",
              fontWeight: "bold",
            }}
            onClick={togglePerformanceDropdown}
          >
            {
              PERFORMANCE_MACHINE_OPTIONS.find(
                (option) =>
                  option.value === selectedPerformanceMachine,
              )?.label
            }
            <span className="absolute right-[10px] top-1/2 transform -translate-y-1/2">
              {isPerformanceDropdownOpen ? "▲" : "▼"}
            </span>
          </p>
          {isPerformanceDropdownOpen && (
            <div className="absolute top-full left-0 right-0 bg-white z-[1000] block">
              {PERFORMANCE_MACHINE_OPTIONS.map((option) => (
                <div
                  key={option.value}
                  className="p-[10px] cursor-pointer hover:bg-[#f0f0f0] font-['Noto_Sans:Medium',_sans-serif] font-medium text-[#333333] text-[16px]"
                  style={{
                    fontVariationSettings:
                      "'CTGR' 0, 'wdth' 100",
                  }}
                  onClick={() =>
                    selectPerformanceOption(option.value)
                  }
                >
                  {option.label}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="box-border content-stretch flex flex-row gap-1 items-center justify-end p-0 relative shrink-0">
          <div className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7">
            <Settings />
          </div>
          <div className="bg-[#ffffff] overflow-clip relative shrink-0 size-7">
            <div className="absolute left-1 overflow-clip rounded size-5 top-1">
              <div className="absolute box-border content-stretch flex flex-col gap-[11px] items-end justify-start left-1/2 p-0 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%]">
                <ExportMenu chartRef={chartRef} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div ref={chartRef} className="w-full h-[400px]" />
    </div>
  );
}

function MachineWiseConsumptionChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<any>(null);
  const { generateRealisticData, lastUpdated, selectedDuration } = useTimeContext();
  const [visibleSeries, setVisibleSeries] = useState<{
    [key: string]: boolean;
  }>({
    "B IMM 1300 TA": true,
    "B IMM 2000T KM": true,
    "B IMM 2300 TA ENGEL": true,
    "B IMM 2300 TB KM": true,
    "B KTX IMG": true,
  });

  const toggleSeries = (machineName: string) => {
    if (
      chartInstanceRef.current &&
      chartInstanceRef.current.series &&
      chartInstanceRef.current.series[0]
    ) {
      const points = chartInstanceRef.current.series[0].points;
      const point = points.find(
        (p: any) => p.name === machineName,
      );

      if (point) {
        if (point.visible) {
          point.setVisible(false, false);
        } else {
          point.setVisible(true, false);
        }
        chartInstanceRef.current.redraw();

        setVisibleSeries((prev) => ({
          ...prev,
          [machineName]: !prev[machineName],
        }));
      }
    }
  };

  useEffect(() => {
    if (!chartRef.current) return;

    import("highcharts")
      .then((Highcharts) => {
        if (!chartRef.current) return;

        // Update machine data when time context changes
        const consumptionData = generateRealisticData("consumption");
        const totalConsumption = parseInt(
          consumptionData.current.replace(/,/g, ""),
        );

        // Define distribution percentages for each machine (total should be ~100%)
        const distributionPercentages = {
          "B IMM 1300 TA": 0.24, // 24%
          "B IMM 2000T KM": 0.21, // 21%
          "B IMM 2300 TA ENGEL": 0.18, // 18%
          "B IMM 2300 TB KM": 0.22, // 22%
          "B KTX IMG": 0.15, // 15%
        };

        // Calculate consumption for each machine based on total and distribution
        const machineData = [
          {
            name: "B IMM 1300 TA",
            y: Math.round(
              totalConsumption *
                distributionPercentages["B IMM 1300 TA"],
            ),
            color: "#F0B41C",
          },
          {
            name: "B IMM 2000T KM",
            y: Math.round(
              totalConsumption *
                distributionPercentages["B IMM 2000T KM"],
            ),
            color: "#1878F3",
          },
          {
            name: "B IMM 2300 TA ENGEL",
            y: Math.round(
              totalConsumption *
                distributionPercentages["B IMM 2300 TA ENGEL"],
            ),
            color: "#077069",
          },
          {
            name: "B IMM 2300 TB KM",
            y: Math.round(
              totalConsumption *
                distributionPercentages["B IMM 2300 TB KM"],
            ),
            color: "#FE6612",
          },
          {
            name: "B KTX IMG",
            y: Math.round(
              totalConsumption *
                distributionPercentages["B KTX IMG"],
            ),
            color: "#E3319C",
          },
        ];

        // Safely destroy existing chart
        safeDestroyChart(chartRef, chartInstanceRef.current);

        const chart = Highcharts.default.chart(chartRef.current, {
          accessibility: {
            enabled: false,
          },
          chart: {
            type: "pie",
            backgroundColor: "transparent",
            height: 352,
            width: 352,
            spacingTop: 0,
            spacingRight: 0,
            spacingBottom: 0,
            spacingLeft: 0,
          },
          title: {
            text: undefined,
          },
          tooltip: {
            pointFormat:
              "<b>{point.name}</b>: {point.y} kWh ({point.percentage:.2f}%)",
            style: {
              fontFamily: "Noto Sans, sans-serif",
              fontSize: "14px",
            },
          },
          legend: {
            enabled: false,
          },
          plotOptions: {
            pie: {
              allowPointSelect: true,
              cursor: "pointer",
              dataLabels: {
                enabled: false,
              },
              showInLegend: true,
              innerSize: 0,
              borderWidth: 2,
              borderColor: "#ffffff",
              states: {
                hover: {
                  halo: {
                    size: 0,
                  },
                },
              },
            },
          },
          series: [
            {
              name: "Machine Consumption",
              colorByPoint: true,
              data: machineData,
            },
          ],
          credits: {
            enabled: false,
          },
          exporting: {
            enabled: true,
            buttons: {
              contextButton: {
                enabled: false,
              },
            },
          },
        });

        // Store chart instances safely
        chartInstanceRef.current = chart;
        if (chartRef.current) {
          (chartRef.current as any).highchartsChart = chart;
        }
      })
      .catch((error) => {
        console.error("Failed to load Highcharts:", error);
      });

    return () => {
      safeDestroyChart(chartRef, chartInstanceRef.current);
      chartInstanceRef.current = null;
    };
  }, [generateRealisticData, lastUpdated, selectedDuration]);

  return (
    <div className="bg-[#ffffff] h-[450px] overflow-clip relative rounded-lg shrink-0 w-full max-w-full">
      <div
        className="absolute top-4 right-4 flex gap-1 z-[1000]"
        style={{ marginRight: "15px" }}
      >
        <div className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7 flex items-center justify-center">
          <Settings />
        </div>
        <div className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7 flex items-center justify-center">
          <ExportMenu chartRef={chartRef} />
        </div>
      </div>

      <div
        className="absolute font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] left-4 text-[#2f4256] text-[20px] text-left text-nowrap top-4 tracking-[0.03px]"
        style={{
          fontVariationSettings: "'CTGR' 0, 'wdth' 100",
        }}
      >
        <p className="adjustLetterSpacing block leading-[28px] whitespace-pre">
          Machine Wise Consumption
        </p>
      </div>

      {/* Highcharts Pie Chart */}
      <div className="absolute left-1/2 transform -translate-x-1/2 size-[352px] top-[38px] max-w-[calc(100%-2rem)]">
        <div
          ref={chartRef}
          className="w-full h-full mx-[0px] my-[-10px] p-[0px] px-[0px] py-[5px]"
        />
      </div>

      {/* Custom Legend */}
      <div
        className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 z-[1000] p-2 mb-[10px]"
        style={{
          width: "calc(90% + 0px)",
          minWidth: "500px",
        }}
      >
        <div className="flex flex-wrap gap-2 justify-center items-center">
          {[
            { name: "B IMM 1300 TA", color: "#F0B41C" },
            { name: "B IMM 2000T KM", color: "#1878F3" },
            { name: "B IMM 2300 TA ENGEL", color: "#077069" },
            { name: "B IMM 2300 TB KM", color: "#FE6612" },
            { name: "B KTX IMG", color: "#E3319C" },
          ].map((machine) => (
            <div
              key={machine.name}
              className={`flex items-center gap-1 px-2 py-1 rounded cursor-pointer transition-all duration-200 hover:bg-gray-50 ${
                !visibleSeries[machine.name]
                  ? "opacity-50 line-through"
                  : ""
              }`}
              onClick={() => toggleSeries(machine.name)}
            >
              <div
                className="w-3 h-3 rounded-full border border-white"
                style={{ backgroundColor: machine.color }}
              />
              <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
                {machine.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MachineWiseStatusTable() {
  return (
    <div className="h-[450px] w-full max-w-full overflow-x-auto overflow-y-hidden">
      <Frame427319390 />
    </div>
  );
}

function UtilityWiseConsumptionChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<any>(null);
  const { generateRealisticData, lastUpdated, selectedDuration } = useTimeContext();

  useEffect(() => {
    if (!chartRef.current) return;

    import("highcharts")
      .then((Highcharts) => {
        if (!chartRef.current) return;

        // Update utility data when time context changes
        const consumptionData = generateRealisticData("consumption");
        const totalConsumption = parseInt(consumptionData.current.replace(/,/g, ""));
        
        // Adjust total consumption based on time period for realistic scaling
        let adjustedTotal = totalConsumption;
        switch (selectedDuration) {
          case "Today":
          case "Yesterday":
            // For daily view, show hourly averages
            adjustedTotal = Math.round(totalConsumption / 24);
            break;
          case "This Week":
          case "Last Week":
            // For weekly view, show daily averages
            adjustedTotal = Math.round(totalConsumption / 7);
            break;
          case "This Month":
          case "Last Month":
            // For monthly view, show daily averages
            adjustedTotal = Math.round(totalConsumption / 30);
            break;
          case "This Year":
          case "Last Year":
            // For yearly view, show monthly averages
            adjustedTotal = Math.round(totalConsumption / 12);
            break;
        }
        
        // Define distribution percentages for utilities
        const distributionPercentages = {
          "Electricity": 0.55, // 55%
          "Water": 0.18, // 18%
          "Gas": 0.13, // 13%
          "Steam": 0.09, // 9%
          "Compressed Air": 0.05, // 5%
        };
        
        // Calculate consumption for each utility based on adjusted total
        const utilityData = [
          {
            name: "Electricity",
            y: Math.round(adjustedTotal * distributionPercentages["Electricity"]),
            color: "#2764a8",
          },
          {
            name: "Water",
            y: Math.round(adjustedTotal * distributionPercentages["Water"]),
            color: "#1878F3",
          },
          {
            name: "Gas",
            y: Math.round(adjustedTotal * distributionPercentages["Gas"]),
            color: "#F0B41C",
          },
          {
            name: "Steam",
            y: Math.round(adjustedTotal * distributionPercentages["Steam"]),
            color: "#FE6612",
          },
          {
            name: "Compressed Air",
            y: Math.round(adjustedTotal * distributionPercentages["Compressed Air"]),
            color: "#077069",
          },
        ];

        // Safely destroy existing chart
        safeDestroyChart(chartRef, chartInstanceRef.current);

        const chart = Highcharts.default.chart(chartRef.current, {
          accessibility: {
            enabled: false,
          },
          chart: {
            type: "pie",
            backgroundColor: "transparent",
            height: 350,
            width: 340,
            spacingTop: 10,
            spacingRight: 0,
            spacingBottom: 50,
            spacingLeft: 10,
          },
          title: {
            text: undefined,
          },
          tooltip: {
            pointFormat: `<b>{point.name}</b>: {point.y} kWh${
              selectedDuration === "Today" || selectedDuration === "Yesterday"
                ? "/hour"
                : selectedDuration.includes("Week")
                ? "/day"
                : selectedDuration.includes("Month")
                ? "/day"
                : "/month"
            } ({point.percentage:.2f}%)`,
            style: {
              fontFamily: "Noto Sans, sans-serif",
              fontSize: "14px",
            },
          },
          legend: {
            enabled: true,
            align: "center",
            verticalAlign: "bottom",
            layout: "horizontal",
            itemStyle: {
              color: "#5f5f5f",
              fontSize: "12px",
              fontFamily: "Noto Sans, sans-serif",
              fontWeight: "500",
              cursor: "pointer",
            },
            itemHoverStyle: {
              color: "#2764a8",
            },
            itemHiddenStyle: {
              color: "#cccccc",
              textDecoration: "line-through",
            },
            symbolRadius: 4,
            symbolHeight: 8,
            symbolWidth: 12,
            itemDistance: 15,
            margin: 10,
            padding: 6,
            useHTML: false,
            zIndex: 1000,
            floating: false,
          },
          plotOptions: {
            pie: {
              allowPointSelect: true,
              cursor: "pointer",
              dataLabels: {
                enabled: false,
              },
              showInLegend: true,
              innerSize: 0,
              borderWidth: 2,
              borderColor: "#ffffff",
              states: {
                hover: {
                  halo: {
                    size: 0,
                  },
                },
              },
            },
          },
          series: [
            {
              name: "Utility Consumption",
              colorByPoint: true,
              data: utilityData,
            },
          ],
          credits: {
            enabled: false,
          },
          exporting: {
            enabled: true,
            buttons: {
              contextButton: {
                enabled: false,
              },
            },
          },
        });

        // Store chart instances safely
        chartInstanceRef.current = chart;
        if (chartRef.current) {
          (chartRef.current as any).highchartsChart = chart;
        }
      })
      .catch((error) => {
        console.error("Failed to load Highcharts:", error);
      });

    return () => {
      safeDestroyChart(chartRef, chartInstanceRef.current);
      chartInstanceRef.current = null;
    };
  }, [generateRealisticData, lastUpdated, selectedDuration]);

  return (
    <div className="bg-[#ffffff] h-[450px] overflow-clip relative rounded-lg shrink-0 w-full max-w-full">
      <div className="absolute top-4 right-4 flex gap-1">
        <div className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7">
          <Settings />
        </div>
        <div className="bg-[#ffffff] overflow-clip relative shrink-0 size-7 mx-[15px] my-[0px]">
          <div className="absolute left-1 overflow-clip rounded size-5 top-1">
            <div className="absolute box-border content-stretch flex flex-col gap-[11px] items-end justify-start left-1/2 p-0 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%]">
              <ExportMenu chartRef={chartRef} />
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] left-4 text-[#2f4256] text-[20px] text-left text-nowrap top-4 tracking-[0.03px]"
        style={{
          fontVariationSettings: "'CTGR' 0, 'wdth' 100",
        }}
      >
        <p className="adjustLetterSpacing block leading-[28px] whitespace-pre">
          Utility Wise Consumption
        </p>
      </div>

      {/* Highcharts Pie Chart */}
      <div className="absolute left-1/2 transform -translate-x-1/2 w-[340px] h-[350px] top-[50px] max-w-[calc(100%-2rem)]">
        <div
          ref={chartRef}
          className="w-full h-full mx-[0px] my-[50px]"
        />
      </div>
    </div>
  );
}

function SolarMSEBDGChart() {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstanceRef = useRef<any>(null);
  const { generateChartData, generateRealisticData, lastUpdated, selectedDuration, filterDataToCurrent } = useTimeContext();

  useEffect(() => {
    if (!chartRef.current) return;

    import("highcharts")
      .then((Highcharts) => {
        if (!chartRef.current) return;

        // Use the time context chart data generation for proper time filtering
        const chartData = generateChartData();
        const { categories, dataPoints } = chartData;
        
        // Generate realistic data for each energy source
        const solarData = generateRealisticData("solar");
        const msebData = generateRealisticData("mseb");
        const dgData = generateRealisticData("dg");
        
        // Parse current values for display
        const solarCurrent = parseInt(solarData.current.replace(/,/g, ""));
        const msebCurrent = parseInt(msebData.current.replace(/,/g, ""));
        const dgCurrent = parseInt(dgData.current.replace(/,/g, ""));

        // Generate time-series data based on time context
        const generateTimeSeriesData = (baseValue: number, type: string) => {
          return Array.from({ length: dataPoints }, (_, i) => {
            const seedValue = Math.floor(lastUpdated / 60000) + i;
            const timeVariation = Math.sin(seedValue * 0.1) * 0.3 + 1; // ±30% time-based variation
            
            let multiplier;
            switch (type) {
              case 'solar':
                // Solar varies more during day/night cycles
                multiplier = 0.7 + Math.sin(seedValue * 0.2617) * 0.3; // 40-100% variation
                break;
              case 'mseb':
                // MSEB is more stable but has some variation
                multiplier = 0.85 + Math.sin(seedValue * 0.1234) * 0.15; // 70-100% variation
                break;
              case 'dg':
                // DG has high variation, often used as backup
                multiplier = 0.3 + Math.sin(seedValue * 0.3456) * 0.7; // 0-100% variation
                break;
              default:
                multiplier = 1;
            }
            
            return parseFloat(Math.max(0, (baseValue / dataPoints) * timeVariation * multiplier).toFixed(1));
          });
        };

        // Generate full data arrays
        const fullSolarData = generateTimeSeriesData(solarCurrent, 'solar');
        const fullMsebData = generateTimeSeriesData(msebCurrent, 'mseb');
        const fullDgData = generateTimeSeriesData(dgCurrent, 'dg');

        // Apply real-time filtering to only show data up to current time
        const { data: solarFiltered, categories: filteredCategories } = filterDataToCurrent(fullSolarData, categories);
        const { data: msebFiltered } = filterDataToCurrent(fullMsebData, categories);
        const { data: dgFiltered } = filterDataToCurrent(fullDgData, categories);

        // Safely destroy existing chart
        safeDestroyChart(chartRef, chartInstanceRef.current);

        const chart = Highcharts.default.chart(chartRef.current, {
          accessibility: {
            enabled: false,
          },
          chart: {
            type: "column",
            backgroundColor: "transparent",
            height: 270,
            spacingTop: 10,
            spacingRight: 20,
            spacingBottom: 50,
            spacingLeft: 20,
          },
          title: {
            text: undefined,
          },
          tooltip: {
            shared: true,
            style: {
              fontFamily: "Noto Sans, sans-serif",
              fontSize: "14px",
            },
            formatter: function() {
              let tooltipText = `<b>${this.x}</b><br/>`;
              this.points?.forEach((point: any) => {
                tooltipText += `${point.series.name}: <b>${point.y.toFixed(1)} kWh</b><br/>`;
              });
              return tooltipText;
            }
          },
          xAxis: {
            categories: filteredCategories,
            labels: {
              style: {
                color: "#333333",
                fontSize: "12px",
                fontFamily: "Noto Sans, sans-serif",
              },
              rotation: selectedDuration.includes("Month") && filteredCategories.length > 15 ? -45 : 0,
              step: selectedDuration === "Today" || selectedDuration === "Yesterday" ? 2 : 1,
            },
            lineColor: "#CCCCCC",
            tickColor: "#CCCCCC",
          },
          yAxis: {
            title: {
              text: `Energy (kWh)${
                selectedDuration === "Today" || selectedDuration === "Yesterday"
                  ? "/hour"
                  : selectedDuration.includes("Week")
                  ? "/day"
                  : selectedDuration.includes("Month")
                  ? "/day"
                  : "/period"
              }`,
              style: {
                color: "#707070",
                fontSize: "14px",
                fontFamily: "Noto Sans, sans-serif",
              },
            },
            labels: {
              style: {
                color: "#707070",
                fontSize: "12px",
                fontFamily: "Noto Sans, sans-serif",
              },
            },
            gridLineColor: "#CCCCCC",
            min: 0,
          },
          legend: {
            enabled: true,
            align: "center",
            verticalAlign: "bottom",
            layout: "horizontal",
            itemStyle: {
              color: "#5f5f5f",
              fontSize: "12px",
              fontFamily: "Noto Sans, sans-serif",
              fontWeight: "500",
              cursor: "pointer",
            },
            itemHoverStyle: {
              color: "#2764a8",
            },
            itemHiddenStyle: {
              color: "#cccccc",
              textDecoration: "line-through",
            },
            symbolRadius: 4,
            symbolHeight: 8,
            symbolWidth: 12,
            itemDistance: 20,
            margin: 10,
            padding: 5,
          },
          plotOptions: {
            column: {
              borderWidth: 0,
              groupPadding: 0.3,
              pointPadding: 0.1,
              dataLabels: {
                enabled: false,
              },
            },
          },
          series: [
            {
              name: "Solar",
              data: solarFiltered,
              color: "#F0B41C",
            },
            {
              name: "MSEB",
              data: msebFiltered,
              color: "#2764A8",
            },
            {
              name: "DG",
              data: dgFiltered,
              color: "#E83C3C",
            },
          ],
          credits: {
            enabled: false,
          },
          exporting: {
            enabled: true,
            buttons: {
              contextButton: {
                enabled: false,
              },
            },
          },
        });

        // Store chart instances safely
        chartInstanceRef.current = chart;
        if (chartRef.current) {
          (chartRef.current as any).highchartsChart = chart;
        }
      })
      .catch((error) => {
        console.error("Failed to load Highcharts:", error);
      });

    return () => {
      safeDestroyChart(chartRef, chartInstanceRef.current);
      chartInstanceRef.current = null;
    };
  }, [generateChartData, generateRealisticData, lastUpdated, selectedDuration, filterDataToCurrent]);

  return (
    <div className="bg-[#ffffff] h-[320px] overflow-clip relative rounded-lg shrink-0 w-full max-w-full">
      <div className="absolute top-4 right-4 flex gap-1 z-[1000]">
        <div className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7 flex items-center justify-center">
          <Settings />
        </div>
        <div className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7 flex items-center justify-center">
          <ExportMenu chartRef={chartRef} />
        </div>
      </div>

      <div
        className="absolute font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] left-4 text-[#2f4256] text-[20px] text-left text-nowrap top-4 tracking-[0.03px]"
        style={{
          fontVariationSettings: "'CTGR' 0, 'wdth' 100",
        }}
      >
        <p className="adjustLetterSpacing block leading-[28px] whitespace-pre">
          Solar / MSEB / DG
        </p>
      </div>

      <div className="absolute left-4 top-[60px] w-full pr-20">
        <div ref={chartRef} className="w-full h-[270px]" />
      </div>
    </div>
  );
}

export default function MachineWiseStatusDashboard() {
  return (
    <div
      className="bg-[#f5f5f5] px-5 pb-5 overflow-x-hidden"
      style={{ width: "calc(100% + 50px)" }}
    >
      <div className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative w-full max-w-full">
        {/* Top Row - Performance Overview and Machine Wise Consumption */}
        <div className="box-border content-stretch flex flex-col lg:flex-row gap-5 items-center justify-start p-0 relative shrink-0 w-full my-[0px] mx-[0px] m-[0px] mt-[15px]">
          <div className="w-full lg:w-[60%]">
            <PerformanceOverviewChart />
          </div>
          <div className="w-full lg:w-[40%]">
            <MachineWiseConsumptionChart />
          </div>
        </div>

        {/* Middle Row - Machine Wise Status and Utility Wise Consumption */}
        <div className="box-border content-stretch flex flex-col lg:flex-row gap-5 items-center justify-start p-0 relative shrink-0 w-full">
          <div className="w-full lg:w-[70%]">
            <MachineWiseStatusTable />
          </div>
          <div className="w-full lg:w-[30%]">
            <UtilityWiseConsumptionChart />
          </div>
        </div>

        {/* Bottom Row - Solar vs MSEB vs DG */}
        <SolarMSEBDGChart />
      </div>
    </div>
  );
}