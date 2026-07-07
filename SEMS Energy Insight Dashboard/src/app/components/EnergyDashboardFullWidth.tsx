import React, { useState, useEffect } from 'react';
import svgPaths from "../imports/svg-f9tbtcapuc";
import imgPixelcutExport1 from "figma:asset/32f0e7b24f51e0c2aefe08e612d4b87e837b4b35.png";
import DashboardCharts from "./DashboardCharts";
import Frame2609309 from "../imports/Frame2609309";
import GlobalTimePicker from "./GlobalTimePicker";
import PeriodicityPicker from "./PeriodicityPicker";
import { useTimeContext } from "./TimeContext";

function Frame2608981() {
  return (
    <div className="bg-[#2f4050] box-border content-stretch flex flex-row gap-2.5 items-center justify-center px-1 py-0.5 relative rounded shrink-0">
      <div
        className="flex flex-col font-['Noto_Sans:SemiBold',_sans-serif] font-semibold justify-end leading-[0] relative shrink-0 text-[#ffffff] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">This Year</p>
      </div>
    </div>
  );
}

function Event() {
  return (
    <div className="relative shrink-0 size-5" data-name="event">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="event">
          <mask
            height="20"
            id="mask0_1_328"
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
          <g mask="url(#mask0_1_328)">
            <path
              d={svgPaths.p36717140}
              fill="var(--fill-0, #4D4D4D)"
              id="event_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ArrowInsert() {
  return (
    <div className="relative size-6" data-name="arrow_insert">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="arrow_insert">
          <mask
            height="24"
            id="mask0_1_320"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="24"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="24"
              id="Bounding box"
              width="24"
            />
          </mask>
          <g mask="url(#mask0_1_320)">
            <path
              d={svgPaths.p368cf800}
              fill="var(--fill-0, white)"
              id="arrow_insert_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Bolt() {
  return (
    <div
      className="[grid-area:1_/_1] ml-[9.036px] mt-[9.036px] relative size-[26.286px]"
      data-name="bolt"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 27 27"
      >
        <g id="bolt">
          <mask
            height="27"
            id="mask0_1_312"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="27"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="26.2857"
              id="Bounding box"
              width="26.2857"
            />
          </mask>
          <g mask="url(#mask0_1_312)">
            <path
              d={svgPaths.p25f62a00}
              fill="var(--fill-0, white)"
              id="bolt_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function AlarmAdd() {
  return (
    <div
      className="[grid-area:1_/_1] ml-[8.659px] mt-[9.518px] relative size-[26.5px]"
      data-name="alarm_add"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 27 27"
      >
        <g id="alarm_add">
          <mask
            height="27"
            id="mask0_1_292"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="27"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="26.5"
              id="Bounding box"
              width="26.5"
            />
          </mask>
          <g mask="url(#mask0_1_292)">
            <path
              d={svgPaths.p8baa580}
              fill="var(--fill-0, white)"
              id="alarm_add_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Co2() {
  return (
    <div
      className="[grid-area:1_/_1] ml-[8.202px] mt-[8.344px] relative size-[28.5px]"
      data-name="co2"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 29 29"
      >
        <g id="co2">
          <mask
            height="29"
            id="mask0_1_296"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="29"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="28.5"
              id="Bounding box"
              width="28.5"
            />
          </mask>
          <g mask="url(#mask0_1_296)">
            <path
              d={svgPaths.p2b3c9180}
              fill="var(--fill-0, white)"
              id="co2_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ArrowDownwardAlt() {
  return (
    <div className="relative shrink-0 size-5" data-name="arrow_downward_alt">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="arrow_downward_alt">
          <mask
            height="20"
            id="mask0_1_308"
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
          <g mask="url(#mask0_1_308)">
            <path
              d={svgPaths.p2ab32f00}
              fill="var(--fill-0, #00A251)"
              id="arrow_downward_alt_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

// Dynamic KPI Cards with Smart Comparison Labels
function TotalConsumptionCard() {
  const { generateRealisticData, lastUpdated } = useTimeContext();
  const [data, setData] = useState({ current: '1,040', lastPeriod: '1,241', change: '201', percentage: '16.2', comparisonLabel: 'Yesterday' });

  useEffect(() => {
    const mockData = generateRealisticData('consumption');
    setData(mockData);
  }, [generateRealisticData, lastUpdated]);

  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative w-full">
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
              <Bolt />
            </div>
            <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">
                  Total Consumption
                </p>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full">
            <div
              className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              <p className="block leading-[normal] whitespace-pre">{data.current} kWh</p>
            </div>
            <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  {data.comparisonLabel} ({data.lastPeriod} kWh)
                </p>
              </div>
              <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                <ArrowDownwardAlt />
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">{data.change} ({data.percentage}%) </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThisMonthSECCard() {
  const { generateRealisticData, lastUpdated } = useTimeContext();
  const [data, setData] = useState({ current: '4.2', lastPeriod: '3.8', change: '0.4', percentage: '10.5', isIncrease: true, comparisonLabel: 'Yesterday' });

  useEffect(() => {
    const mockData = generateRealisticData('sec');
    setData(mockData);
  }, [generateRealisticData, lastUpdated]);

  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative w-full">
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
              <Bolt />
            </div>
            <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">This Month SEC</p>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full">
            <div
              className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              <p className="block leading-[normal] whitespace-pre">{data.current} kWh/kg</p>
            </div>
            <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  {data.comparisonLabel} ({data.lastPeriod} kWh/kg)
                </p>
              </div>
              <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="flex-none rotate-[180deg]">
                    <div className="relative size-5" data-name="arrow_downward_alt">
                      <svg
                        className="block size-full"
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 20 20"
                      >
                        <g id="arrow_downward_alt">
                          <mask
                            height="20"
                            id="mask0_1_316"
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
                          <g mask="url(#mask0_1_316)">
                            <path
                              d={svgPaths.p2ab32f00}
                              fill={data.isIncrease ? "var(--fill-0, #D92D20)" : "var(--fill-0, #00A251)"}
                              id="arrow_downward_alt_2"
                            />
                          </g>
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
                <div
                  className={`font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[18px] text-left text-nowrap tracking-[0.027px] ${data.isIncrease ? 'text-[#d92d20]' : 'text-[#00a251]'}`}
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">{data.change} ({data.percentage}%) </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RunHoursCard() {
  const { generateRealisticData, lastUpdated } = useTimeContext();
  const [data, setData] = useState({ current: '18:24:15 hrs', lastPeriod: '16:48:22 hrs', changeHours: '1.6', percentage: '9.5', comparisonLabel: 'Yesterday' });

  useEffect(() => {
    const mockData = generateRealisticData('runHours');
    setData(mockData);
  }, [generateRealisticData, lastUpdated]);

  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative w-full">
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
              <AlarmAdd />
            </div>
            <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">Run Hours</p>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full">
            <div
              className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              <p className="block leading-[normal] whitespace-pre">{data.current}</p>
            </div>
            <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  {data.comparisonLabel} ({data.lastPeriod})
                </p>
              </div>
              <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                <div className="flex items-center justify-center relative shrink-0">
                  <div className="flex-none rotate-[180deg]">
                    <ArrowDownwardAlt />
                  </div>
                </div>
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">+{data.changeHours} hrs ({data.percentage}%) </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function IdleHoursCard() {
  const { generateRealisticData, lastUpdated } = useTimeContext();
  const [data, setData] = useState({ current: '05:35:45 hrs', lastPeriod: '07:11:38 hrs', changeHours: '1.6', percentage: '22.4', comparisonLabel: 'Yesterday' });

  useEffect(() => {
    const mockData = generateRealisticData('idleHours');
    setData(mockData);
  }, [generateRealisticData, lastUpdated]);

  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative w-full">
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
              <AlarmAdd />
            </div>
            <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">Idle Hours</p>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full">
            <div
              className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              <p className="block leading-[normal] whitespace-pre">{data.current}</p>
            </div>
            <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  {data.comparisonLabel} ({data.lastPeriod})
                </p>
              </div>
              <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                <ArrowDownwardAlt />
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">-{data.changeHours} hrs ({data.percentage}%) </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EnergyLossCard() {
  const { generateRealisticData, lastUpdated } = useTimeContext();
  const [data, setData] = useState({ current: '104.0', lastPeriod: '124.1', change: '20.1', percentage: '16.2', comparisonLabel: 'Yesterday' });

  useEffect(() => {
    const mockData = generateRealisticData('energyLoss');
    setData(mockData);
  }, [generateRealisticData, lastUpdated]);

  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative w-full">
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
              <Bolt />
            </div>
            <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">Energy Loss from Idle Time</p>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full">
            <div
              className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              <p className="block leading-[normal] whitespace-pre">{data.current} kWh</p>
            </div>
            <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  {data.comparisonLabel} ({data.lastPeriod} kWh)
                </p>
              </div>
              <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                <ArrowDownwardAlt />
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">-{data.change} ({data.percentage}%) </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CO2EmissionCard() {
  const { generateRealisticData, lastUpdated } = useTimeContext();
  const [dgData, setDgData] = useState({ current: '0.94', lastPeriod: '0.91', change: '0.03', percentage: '3.29', isIncrease: true, comparisonLabel: 'Yesterday' });
  const [msebData, setMsebData] = useState({ current: '728.0', lastPeriod: '869.3', change: '-141.3', percentage: '-16.25', comparisonLabel: 'Yesterday' });

  useEffect(() => {
    const dgMockData = generateRealisticData('co2DG');
    const msebMockData = generateRealisticData('co2MSEB');
    setDgData(dgMockData);
    setMsebData(msebMockData);
  }, [generateRealisticData, lastUpdated]);

  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg self-stretch shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative size-full">
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
              <Co2 />
            </div>
            <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">CO2 Emission</p>
              </div>
            </div>
          </div>
          <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
            <div className="box-border content-stretch flex flex-row gap-6 items-start justify-start p-0 relative shrink-0 w-full">
              <div className="flex-1 box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 min-w-0">
                <div
                  className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#323232] text-[16px] text-left whitespace-nowrap tracking-[0.024px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">DG</p>
                </div>
              </div>
              <div className="relative self-stretch shrink-0 w-0">
                <div className="absolute bottom-0 left-[-1px] right-[-1px] top-0">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 22">
                    <path d="M1 0V22" stroke="#C2C2C2" strokeWidth="2" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 min-w-0">
                <div
                  className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#323232] text-[16px] text-left whitespace-nowrap tracking-[0.024px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">MSEB</p>
                </div>
              </div>
            </div>
            <div className="box-border content-stretch flex flex-row gap-6 items-center justify-start p-0 relative shrink-0 w-full">
              <div className="flex-1 box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 min-w-0 pr-2">
                <div
                  className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-left whitespace-nowrap"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="block leading-[normal] whitespace-pre">{dgData.current} Kg</p>
                </div>
                <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
                  <div
                    className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left whitespace-nowrap tracking-[0.021px]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">{dgData.comparisonLabel} ({dgData.lastPeriod} kg)</p>
                  </div>
                  <div
                    className={`font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[18px] text-left whitespace-nowrap tracking-[0.027px] ${dgData.isIncrease ? 'text-[#d92d20]' : 'text-[#00a251]'}`}
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">{dgData.isIncrease ? '↑' : '↓'} {dgData.change} ({dgData.percentage}%)</p>
                  </div>
                </div>
              </div>
              <div className="h-full relative shrink-0 w-0">
                <div className="absolute bottom-0 left-[-1px] right-[-1px] top-0">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 2 126">
                    <path d="M1 0V126" stroke="#C2C2C2" strokeWidth="2" />
                  </svg>
                </div>
              </div>
              <div className="flex-1 box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 min-w-0 pl-2">
                <div
                  className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-left whitespace-nowrap"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="block leading-[normal] whitespace-pre">{msebData.current} Kgs</p>
                </div>
                <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
                  <div
                    className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left tracking-[0.021px]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="adjustLetterSpacing block leading-[normal] break-words">{msebData.comparisonLabel} ({msebData.lastPeriod} kgs)</p>
                  </div>
                  <div
                    className={`font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[18px] text-left whitespace-nowrap tracking-[0.027px] ${parseFloat(msebData.change) < 0 ? 'text-[#00a251]' : 'text-[#d92d20]'}`}
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">{parseFloat(msebData.change) < 0 ? '↓' : '↑'} {msebData.change} ({msebData.percentage}%)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CO2EmissionSavedCard() {
  const { generateRealisticData, lastUpdated } = useTimeContext();
  const [data, setData] = useState({ current: '73.0', lastPeriod: '69.4', change: '3.6', percentage: '5.2', comparisonLabel: 'Yesterday' });

  useEffect(() => {
    const mockData = generateRealisticData('co2Saved');
    setData(mockData);
  }, [generateRealisticData, lastUpdated]);

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative rounded-lg self-stretch shrink-0 w-[312px]">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
          <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
          <Co2 />
        </div>
        <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
          <div
            className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            <p className="block leading-[normal] whitespace-pre">CO2 Emission Saved</p>
          </div>
        </div>
      </div>
      <div className="basis-0 box-border content-stretch flex flex-col gap-0.5 grow items-start justify-center min-h-px min-w-px p-0 relative shrink-0 w-full">
        <div
          className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-left text-nowrap"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          <p className="block leading-[normal] whitespace-pre">{data.current} Kg</p>
        </div>
        <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
          <div
            className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">{data.comparisonLabel} ( {data.lastPeriod} kg )</p>
          </div>
          <div
            className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">↑ +{data.change} ({data.percentage}%)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function DGConsumptionCard() {
  const { generateRealisticData, lastUpdated } = useTimeContext();
  const [data, setData] = useState({ current: '39.0', lastPeriod: '54.2', change: '-15.2', percentage: '-28.04', comparisonLabel: 'Yesterday' });

  useEffect(() => {
    const mockData = generateRealisticData('dgConsumption');
    setData(mockData);
  }, [generateRealisticData, lastUpdated]);

  return (
    <div className="bg-[#ffffff] box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative rounded-lg self-stretch shrink-0 w-[312px]">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
          <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
          <Bolt />
        </div>
        <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
          <div
            className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            <p className="block leading-[normal] whitespace-pre">DG Fuel Consumption</p>
          </div>
        </div>
      </div>
      <div className="basis-0 box-border content-stretch flex flex-col gap-0.5 grow items-start justify-center min-h-px min-w-px p-0 relative shrink-0 w-[310px]">
        <div
          className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-left text-nowrap"
          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
        >
          <p className="block leading-[normal] whitespace-pre">{data.current} Liters</p>
        </div>
        <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
          <div
            className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">{data.comparisonLabel} ({data.lastPeriod} L)</p>
          </div>
          <div
            className={`font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[18px] text-left text-nowrap tracking-[0.027px] ${parseFloat(data.change) < 0 ? 'text-[#00a251]' : 'text-[#d92d20]'}`}
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">{parseFloat(data.change) < 0 ? '↓' : '↑'} {data.change} ({data.percentage}%)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EnergyDashboardFullWidth() {
  const { selectedDuration, selectedPeriodicity, setSelectedDuration, setSelectedPeriodicity } = useTimeContext();

  const handleDurationChange = (duration: string) => {
    setSelectedDuration(duration);
  };

  const handlePeriodicityChange = (periodicity: string) => {
    setSelectedPeriodicity(periodicity);
  };

  return (
    <div className="w-screen min-h-screen">
      <div className="w-full max-w-none mx-auto px-5 py-5">
        <div className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative w-full">
          <div className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative w-full">
            {/* Top Controls Row */}
            <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
              <div className="basis-0 box-border content-stretch flex flex-row gap-5 grow h-full items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                <div className="basis-0 box-border content-stretch flex flex-row gap-8 grow items-center justify-start min-h-px min-w-px p-0 relative rounded-lg self-stretch shrink-0">
                  <div className="basis-0 bg-[#ffffff] grow h-full min-h-px min-w-px relative rounded-lg shrink-0">
                    <div className="flex flex-col justify-center overflow-clip relative size-full">
                      <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-center px-4 py-3 relative size-full">
                        <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
                          <div className="basis-0 box-border content-stretch flex flex-row gap-5 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
                            <GlobalTimePicker onDurationChange={handleDurationChange} />
                            <PeriodicityPicker 
                              selectedDuration={selectedDuration} 
                              onPeriodicityChange={handlePeriodicityChange}
                            />
                          </div>
                          <div
                            className="bg-[48.78%_50%] bg-no-repeat bg-size-[122.28%_202.7%] h-[55.5px] opacity-0 shrink-0 w-[92px]"
                            data-name="pixelcut-export 1"
                            style={{ backgroundImage: `url('${imgPixelcutExport1}')` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative self-stretch shrink-0">
                <div 
                  className="bg-[#2764a8] box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[16px] relative rounded-lg shrink-0 cursor-pointer hover:bg-[#1e4d87] transition-colors duration-200"
                  onClick={() => window.open('https://demo.iosense.io/launchpad/view?id=689310fefd1e129e77de3ba2&entityName=Machine%20Data&fromLink=true', '_blank')}
                >
                  <div
                    className="flex flex-col font-['Noto_Sans:SemiBold',_sans-serif] font-semibold justify-end leading-[0] relative shrink-0 text-[#ffffff] text-[20px] text-left text-nowrap"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="block leading-[normal] whitespace-pre">Machine Data</p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                      <ArrowInsert />
                    </div>
                  </div>
                </div>
                <div 
                  className="bg-[#2764a8] box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[16px] relative rounded-lg shrink-0 cursor-pointer hover:bg-[#1e4d87] transition-colors duration-200"
                  onClick={() => window.open('https://demo.iosense.io/launchpad/view?id=689acea674578db4d4990996&entityName=SLD&fromLink=true', '_blank')}
                >
                  <div
                    className="flex flex-col font-['Noto_Sans:SemiBold',_sans-serif] font-semibold justify-end leading-[0] relative shrink-0 text-[#ffffff] text-[20px] text-left text-nowrap"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="block leading-[normal] whitespace-pre">Machine Data</p>
                  </div>
                  <div className="flex items-center justify-center relative shrink-0">
                    <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                      <ArrowInsert />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* First Row of KPI Cards - Now with Dynamic Comparison Labels */}
            <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
              <TotalConsumptionCard />
              <ThisMonthSECCard />
              <RunHoursCard />
              <IdleHoursCard />
              <EnergyLossCard />
            </div>

            {/* Second Row of CO2 Cards - Now with Dynamic Comparison Labels */}
            <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
              <CO2EmissionCard />
              <CO2EmissionSavedCard />
              <DGConsumptionCard />
              {/* MSEB Card */}
              <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg self-stretch shrink-0">
                <div
                  aria-hidden="true"
                  className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
                />
                <div className="relative size-full">
                  <Frame2609309 />
                </div>
              </div>
            </div>

            <DashboardCharts />
          </div>
        </div>
      </div>
    </div>
  );
}