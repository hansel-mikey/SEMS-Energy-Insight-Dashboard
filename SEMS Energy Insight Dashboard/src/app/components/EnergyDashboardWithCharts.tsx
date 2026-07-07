import svgPaths from "../imports/svg-eycl63d807";
import imgPixelcutExport1 from "figma:asset/32f0e7b24f51e0c2aefe08e612d4b87e837b4b35.png";
import { ConsumptionChart } from "./ConsumptionChart";
import { RunHoursChart } from "./RunHoursChart";
import { CO2EmissionChart } from "./CO2EmissionChart";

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

function Frame2608982() {
  return (
    <div className="bg-[#f4f5f6] box-border content-stretch flex flex-row gap-2.5 h-full items-center justify-center pl-3 pr-2 py-2 relative shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div
        className="flex flex-col font-['Noto_Sans:SemiBold',_sans-serif] font-semibold justify-end leading-[0] relative shrink-0 text-[#8d969f] text-[14px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Duration :</p>
      </div>
      <Frame2608981 />
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[#2f4050] text-[14px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">
          01 Jan 2024 - 27 Dec 2024
        </p>
      </div>
      <Event />
    </div>
  );
}

function Frame427319261() {
  return (
    <div className="h-[46px] relative rounded shrink-0">
      <div className="box-border content-stretch flex flex-row h-[46px] items-start justify-start overflow-clip p-0 relative">
        <Frame2608982 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#cdced0] border-solid inset-0 pointer-events-none rounded"
      />
    </div>
  );
}

function KeyboardArrowDown() {
  return (
    <div className="relative shrink-0 size-5" data-name="keyboard_arrow_down">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="keyboard_arrow_down">
          <mask
            height="20"
            id="mask0_1_300"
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
          <g mask="url(#mask0_1_300)">
            <path
              d={svgPaths.p11410100}
              fill="var(--fill-0, #2F4050)"
              id="keyboard_arrow_down_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame2608983() {
  return (
    <div className="bg-[#f4f5f6] box-border content-stretch flex flex-row gap-2.5 h-full items-center justify-center pl-4 pr-2 py-2 relative shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_1px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div
        className="flex flex-col font-['Noto_Sans:SemiBold',_sans-serif] font-semibold justify-end leading-[0] relative shrink-0 text-[#8d969f] text-[14px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Periodicity :</p>
      </div>
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-end leading-[0] relative shrink-0 text-[#2f4050] text-[14px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Monthly</p>
      </div>
      <KeyboardArrowDown />
    </div>
  );
}

function Frame427319262() {
  return (
    <div className="bg-[#f4f5f6] h-[46px] relative rounded shrink-0">
      <div className="box-border content-stretch flex flex-row h-[46px] items-start justify-start overflow-clip p-0 relative">
        <Frame2608983 />
      </div>
      <div
        aria-hidden="true"
        className="absolute border border-[#cdced0] border-solid inset-0 pointer-events-none rounded"
      />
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

// Modified Total Consumption Card with Chart
function Frame2609298WithChart() {
  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative w-full">
          {/* Header */}
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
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
          
          {/* Chart */}
          <div className="w-full h-[200px]">
            <ConsumptionChart />
          </div>
          
          {/* Stats */}
          <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full">
            <div
              className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              <p className="block leading-[normal] whitespace-pre">1041.4 kWh</p>
            </div>
            <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  Last Month (1241.3 kWh)
                </p>
              </div>
              <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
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
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">199.9 (16.1%) </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Modified Run Hours Card with Chart
function Frame2609307WithChart() {
  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative w-full">
          {/* Header */}
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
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
          
          {/* Chart */}
          <div className="w-full h-[200px]">
            <RunHoursChart />
          </div>
          
          {/* Stats */}
          <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full">
            <div
              className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              <p className="block leading-[normal] whitespace-pre">28:32:12 hrs</p>
            </div>
            <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  Last Month (25:12:51hrs)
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
                            id="mask0_1_304"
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
                          <g mask="url(#mask0_1_304)">
                            <path
                              d={svgPaths.p2ab32f00}
                              fill="var(--fill-0, #00A251)"
                              id="arrow_downward_alt_2"
                            />
                          </g>
                        </g>
                      </svg>
                    </div>
                  </div>
                </div>
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">03:19:21 (13.2%) </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Modified CO2 Emission Card with Chart
function Frame2609310WithChart() {
  return (
    <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative rounded-lg self-stretch shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
      />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative size-full">
          {/* Header */}
          <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
              <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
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
          
          {/* DG/MSEB Section */}
          <div className="box-border content-stretch flex flex-col gap-1 h-[152px] items-start justify-start p-0 relative shrink-0 w-full">
            <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#323232] text-[16px] text-left text-nowrap tracking-[0.024px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  DG
                </p>
              </div>
              <div className="relative self-stretch shrink-0 w-0">
                <div className="absolute bottom-0 left-[-1px] right-[-1px] top-0">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 2 22"
                  >
                    <path
                      d="M1 0V22"
                      id="Vector 26"
                      stroke="var(--stroke-0, #C2C2C2)"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
              <div
                className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#323232] text-[16px] text-left text-nowrap tracking-[0.024px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  MSEB
                </p>
              </div>
            </div>
            
            <div className="basis-0 box-border content-stretch flex flex-row gap-5 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
              <div className="basis-0 box-border content-stretch flex flex-col gap-0.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                <div
                  className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="block leading-[normal] whitespace-pre">0.94 Kg</p>
                </div>
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                    Last Month (0.91 kT)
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
                                fill="var(--fill-0, #D92D20)"
                                id="arrow_downward_alt_2"
                              />
                            </g>
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div
                    className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#d92d20] text-[18px] text-left text-nowrap tracking-[0.027px]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">0.03 (3.29%) </p>
                  </div>
                </div>
              </div>
              
              <div className="h-full relative shrink-0 w-0">
                <div className="absolute bottom-0 left-[-1px] right-[-1px] top-0">
                  <svg
                    className="block size-full"
                    fill="none"
                    preserveAspectRatio="none"
                    viewBox="0 0 2 126"
                  >
                    <path
                      d="M1 0V126"
                      id="Vector 26"
                      stroke="var(--stroke-0, #C2C2C2)"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>
              
              <div className="basis-0 box-border content-stretch flex flex-col gap-0.5 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                <div
                  className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="block leading-[normal] whitespace-pre">21,740.1 Kgs</p>
                </div>
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                    Previous Month (33,296.15 kgs)
                  </p>
                </div>
                <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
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
                  <div
                    className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="adjustLetterSpacing block leading-[normal] whitespace-pre"> -11,556.04 (-34.71%)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Chart */}
          <div className="w-full h-[200px] mt-4">
            <CO2EmissionChart />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EnergyDashboardWithCharts() {
  return (
    <div className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative size-full">
      <div className="box-border content-stretch flex flex-col gap-5 items-start justify-start p-0 relative shrink-0 w-[1780px]">
        {/* Top Controls */}
        <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
          <div className="basis-0 box-border content-stretch flex flex-row gap-5 grow h-full items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
            <div className="basis-0 box-border content-stretch flex flex-row gap-8 grow items-center justify-start min-h-px min-w-px p-0 relative rounded-lg self-stretch shrink-0">
              <div className="basis-0 bg-[#ffffff] grow h-full min-h-px min-w-px relative rounded-lg shrink-0">
                <div className="flex flex-col justify-center overflow-clip relative size-full">
                  <div className="box-border content-stretch flex flex-col gap-2.5 items-start justify-center px-4 py-3 relative size-full">
                    <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
                      <div className="basis-0 box-border content-stretch flex flex-row gap-5 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
                        <Frame427319261 />
                        <Frame427319262 />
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
            <div className="bg-[#2764a8] box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[16px] relative rounded-lg shrink-0">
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
            <div className="bg-[#2764a8] box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[16px] relative rounded-lg shrink-0">
              <div
                className="flex flex-col font-['Noto_Sans:SemiBold',_sans-serif] font-semibold justify-end leading-[0] relative shrink-0 text-[#ffffff] text-[20px] text-left text-nowrap"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">SLD</p>
              </div>
              <div className="flex items-center justify-center relative shrink-0">
                <div className="flex-none rotate-[180deg] scale-y-[-100%]">
                  <ArrowInsert />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Rest of the original content with chart integration */}
        {/* I'll continue with the rest of the component but integrate the chart cards */}
        
        {/* KPI Cards Row 1 */}
        <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
          <Frame2609298WithChart />
          
          {/* This Month SEC Card - Original without chart */}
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
                    <p className="block leading-[normal] whitespace-pre">5.2 kWh/kg</p>
                  </div>
                  <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
                    <div
                      className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                    >
                      <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                        Last Month (3.1 kWh/kg)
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
                                    fill="var(--fill-0, #D92D20)"
                                    id="arrow_downward_alt_2"
                                  />
                                </g>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div
                        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#d92d20] text-[18px] text-left text-nowrap tracking-[0.027px]"
                        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      >
                        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">2.1 (67.7%) </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <Frame2609307WithChart />
          
          {/* Idle Hours Card - Original without chart */}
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
                    <p className="block leading-[normal] whitespace-pre">02:02:21 hrs</p>
                  </div>
                  <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
                    <div
                      className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                    >
                      <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                        Last Month (05:03:12 hrs)
                      </p>
                    </div>
                    <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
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
                      <div
                        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      >
                        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">03:00:51 (59.5%) </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Energy Loss from Idle Time - Original without chart */}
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
                  </div>
                  <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                    <div
                      className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-left w-full"
                      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                    >
                      <p className="block leading-[normal]">Energy Loss from Idle Time</p>
                    </div>
                  </div>
                </div>
                
                <div className="box-border content-stretch flex flex-col gap-0.5 items-start justify-start p-0 relative shrink-0 w-full">
                  <div
                    className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    <p className="block leading-[normal] whitespace-pre">121.4 kWh</p>
                  </div>
                  <div className="box-border content-stretch flex flex-col gap-1 items-start justify-start p-0 relative shrink-0 w-full">
                    <div
                      className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                    >
                      <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                        Last Month (152.3 kWh)
                      </p>
                    </div>
                    <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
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
                      <div
                        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                      >
                        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">30.9 (20.3%) </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Cards Row 2 */}
        <div className="box-border content-stretch flex flex-row gap-5 items-start justify-start p-0 relative shrink-0 w-full">
          <Frame2609310WithChart />
          
          {/* CO2 Emission Saved - Original */}
          <div className="bg-[#ffffff] box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative rounded-lg self-stretch shrink-0 w-[312px]">
            <div
              aria-hidden="true"
              className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
            />
            <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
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
              </div>
              <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="block leading-[normal] whitespace-pre">
                    CO2 Emission Saved
                  </p>
                </div>
              </div>
            </div>
            <div className="basis-0 box-border content-stretch flex flex-col gap-0.5 grow items-start justify-center min-h-px min-w-px p-0 relative shrink-0 w-full">
              <div
                className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">6305.3 Kg</p>
              </div>
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  Last Month ( 6703.5 kT )
                </p>
              </div>
              <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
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
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">398.2 (5.9%) </p>
                </div>
              </div>
            </div>
          </div>

          {/* DG Consumption - Original */}
          <div className="bg-[#ffffff] box-border content-stretch flex flex-col gap-3 items-start justify-start p-[20px] relative rounded-lg self-stretch shrink-0 w-[312px]">
            <div
              aria-hidden="true"
              className="absolute border-[#dedede] border-[0px_0px_1px] border-solid inset-0 pointer-events-none rounded-lg"
            />
            <div className="box-border content-stretch flex flex-row gap-3 items-center justify-start p-0 relative shrink-0 w-full">
              <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
                <div className="[grid-area:1_/_1] bg-[#2764a8] ml-0 mt-0 rounded-[4.6px] size-[46px]" />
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
              </div>
              <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="block leading-[normal] whitespace-pre">DG Consumption</p>
                </div>
              </div>
            </div>
            <div className="basis-0 box-border content-stretch flex flex-col gap-0.5 grow items-start justify-center min-h-px min-w-px p-0 relative shrink-0 w-[310px]">
              <div
                className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[24px] text-nowrap text-right"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="block leading-[normal] whitespace-pre">21,740.1 Kgs</p>
              </div>
              <div
                className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#868db6] text-[14px] text-left text-nowrap tracking-[0.021px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
                  Previous Month (33,296.15 kgs)
                </p>
              </div>
              <div className="box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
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
                <div
                  className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#00a251] text-[18px] text-left text-nowrap tracking-[0.027px]"
                  style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                >
                  <p className="adjustLetterSpacing block leading-[normal] whitespace-pre"> -11,556.04 (-34.71%)</p>
                </div>
              </div>
            </div>
          </div>

          {/* MSEB Table - Original */}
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
                    <div
                      className="[grid-area:1_/_1] ml-2.5 mt-2.5 overflow-clip relative size-[26.5px]"
                      data-name="Frame"
                    >
                      <div className="absolute bottom-[1.36%] left-[15.94%] right-[15.94%] top-[1.37%]" data-name="Group">
                        <svg
                          className="block size-full"
                          fill="none"
                          preserveAspectRatio="none"
                          viewBox="0 0 19 26"
                        >
                          <g id="Group">
                            <path
                              d={svgPaths.p24b75c00}
                              fill="var(--fill-0, white)"
                              id="Vector"
                            />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                  <div className="basis-0 box-border content-stretch flex flex-col grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0">
                    <div
                      className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#454545] text-[18px] text-nowrap text-right"
                      style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                    >
                      <p className="block leading-[normal] whitespace-pre">MSEB</p>
                    </div>
                  </div>
                </div>
                
                {/* Table */}
                <div className="relative rounded shrink-0 w-full">
                  <div className="box-border content-stretch flex flex-col items-start justify-start overflow-clip p-0 relative w-full">
                    {/* Header */}
                    <div className="bg-[#edf0f3] box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                      <div
                        aria-hidden="true"
                        className="absolute border-2 border-[#d6dde4] border-solid inset-[-1px] pointer-events-none"
                      />
                      <div className="bg-[#f0f3f6] box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative shrink-0 w-[154px]">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div
                          className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#545d67] text-[16px] text-nowrap text-right"
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          <p className="block leading-[normal] whitespace-pre">Parameter</p>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#f0f3f6] grow min-h-px min-w-px relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#545d67] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">Min</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#f0f3f6] grow min-h-px min-w-px relative shrink-0">
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#545d67] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">Max</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#f0f3f6] grow min-h-px min-w-px relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#545d67] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">Average</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Rows */}
                    <div className="bg-[#edf0f3] box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                      <div
                        aria-hidden="true"
                        className="absolute border-2 border-[#d6dde4] border-solid inset-[-1px] pointer-events-none"
                      />
                      <div className="bg-[#f0f3f6] box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative shrink-0 w-[154px]">
                        <div
                          className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#545d67] text-[16px] text-nowrap text-right"
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          <p className="block leading-[normal] whitespace-pre">Current</p>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">121.3</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">176.4</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">145.3</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-[#edf0f3] box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                      <div
                        aria-hidden="true"
                        className="absolute border-2 border-[#d6dde4] border-solid inset-[-1px] pointer-events-none"
                      />
                      <div className="bg-[#f0f3f6] box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative shrink-0 w-[154px]">
                        <div
                          className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#545d67] text-[16px] text-nowrap text-right"
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          <p className="block leading-[normal] whitespace-pre">Voltage</p>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">121.3</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">176.4</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">145.3</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-[#edf0f3] box-border content-stretch flex flex-row items-center justify-start p-0 relative shrink-0 w-full">
                      <div
                        aria-hidden="true"
                        className="absolute border-2 border-[#d6dde4] border-solid inset-[-1px] pointer-events-none"
                      />
                      <div className="bg-[#f0f3f6] box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative shrink-0 w-[154px]">
                        <div
                          className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#545d67] text-[16px] text-nowrap text-right"
                          style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                        >
                          <p className="block leading-[normal] whitespace-pre">P.F</p>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">0.73</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">0.94</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="basis-0 bg-[#ffffff] grow min-h-px min-w-px relative shrink-0">
                        <div
                          aria-hidden="true"
                          className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid bottom-0 left-0 pointer-events-none right-[-1px] top-0"
                        />
                        <div className="flex flex-row items-center justify-center relative size-full">
                          <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[8px] relative w-full">
                            <div
                              className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#323232] text-[16px] text-nowrap text-right"
                              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                            >
                              <p className="block leading-[normal] whitespace-pre">0.81</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute border border-[#d6dde4] border-solid inset-0 pointer-events-none rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}