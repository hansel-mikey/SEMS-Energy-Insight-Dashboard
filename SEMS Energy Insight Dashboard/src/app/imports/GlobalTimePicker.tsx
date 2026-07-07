import svgPaths from "./svg-pbrjclydia";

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

function Frame427319022() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-center justify-start p-0 relative shrink-0">
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#2f4256] text-[20px] text-left text-nowrap tracking-[0.03px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[28px] whitespace-pre">
          B IMM 1300 TA’s SEC
        </p>
      </div>
      <ArrowDropDown />
    </div>
  );
}

function Info() {
  return (
    <div
      className="absolute left-1/2 size-5 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="info"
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

function Frame427319204() {
  return (
    <div className="bg-[#ffffff] overflow-clip relative shrink-0 size-7">
      <Info />
    </div>
  );
}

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

function Component231() {
  return (
    <div
      className="bg-[#ffffff] overflow-clip relative rounded-sm shrink-0 size-7"
      data-name="Component 231"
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

function Frame427319095() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-end p-0 relative shrink-0">
      <Frame427319204 />
      <Component231 />
      <Frame427319205 />
    </div>
  );
}

function Frame427319037() {
  return (
    <div className="box-border content-stretch flex flex-row items-center justify-between p-0 relative shrink-0 w-full">
      <Frame427319022 />
      <Frame427319095 />
    </div>
  );
}

function Frame2609118() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#707070] text-[12px] text-nowrap text-right"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">6.0</p>
      </div>
      <div
        className="basis-0 grow h-0 min-h-px min-w-px relative shrink-0"
        data-name="line-2"
      >
        <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 775 2"
          >
            <path
              d="M0 1H774.8"
              id="line-2"
              stroke="var(--stroke-0, #CCCCCC)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame2609117() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#707070] text-[12px] text-nowrap text-right"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">4.5</p>
      </div>
      <div
        className="basis-0 grow h-0 min-h-px min-w-px relative shrink-0"
        data-name="line-2"
      >
        <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 775 2"
          >
            <path
              d="M0 1H774.8"
              id="line-2"
              stroke="var(--stroke-0, #CCCCCC)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame2609109() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#707070] text-[12px] text-nowrap text-right"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">3.0</p>
      </div>
      <div
        className="basis-0 grow h-0 min-h-px min-w-px relative shrink-0"
        data-name="line-2"
      >
        <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 775 2"
          >
            <path
              d="M0 1H774.8"
              id="line-2"
              stroke="var(--stroke-0, #CCCCCC)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame2609115() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#707070] text-[12px] text-nowrap text-right"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">1.5</p>
      </div>
      <div
        className="basis-0 grow h-0 min-h-px min-w-px relative shrink-0"
        data-name="line-2"
      >
        <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 775 2"
          >
            <path
              d="M0 1H774.8"
              id="line-2"
              stroke="var(--stroke-0, #CCCCCC)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame2609116() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0 w-full">
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#707070] text-[12px] text-right w-[17px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal]">0</p>
      </div>
      <div
        className="basis-0 grow h-0 min-h-px min-w-px relative shrink-0"
        data-name="line-2"
      >
        <div className="absolute bottom-[-0.5px] left-0 right-0 top-[-0.5px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 775 2"
          >
            <path
              d="M0 1H774.8"
              id="line-2"
              stroke="var(--stroke-0, #CCCCCC)"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ValuesCountainer() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-[242px] items-start justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="Values Countainer"
    >
      <Frame2609118 />
      <Frame2609117 />
      <Frame2609109 />
      <Frame2609115 />
      <Frame2609116 />
    </div>
  );
}

function TopValueCountainer() {
  return (
    <div
      className="mb-[-231px] relative shrink-0 w-full"
      data-name="Top Value Countainer"
    >
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-4 items-center justify-start pl-0 pr-[6.2px] py-0 relative w-full">
          <div className="flex h-[55.859px] items-center justify-center relative shrink-0 w-[24px]">
            <div className="flex-none rotate-[270deg]">
              <div
                className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative text-[#707070] text-[16px] text-left text-nowrap tracking-[0.5px]"
                style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
              >
                <p className="adjustLetterSpacing block leading-[24px] whitespace-pre">
                  kWh/kg
                </p>
              </div>
            </div>
          </div>
          <ValuesCountainer />
        </div>
      </div>
    </div>
  );
}

function ColumnBarStyle() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-56 items-end justify-start p-0 relative shrink-0 w-full"
      data-name="Column Bar Style"
    >
      <div className="absolute left-[22px] size-2.5 top-[163.5px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
    </div>
  );
}

function Frame2609096() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Jan</p>
      </div>
    </div>
  );
}

function ColumnBarStyle1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-56 items-end justify-start p-0 relative shrink-0 w-full"
      data-name="Column Bar Style"
    >
      <div className="absolute left-[22.33px] size-2.5 top-[147.5px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
    </div>
  );
}

function Frame2609097() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle1 />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Feb</p>
      </div>
    </div>
  );
}

function ColumnBarStyle2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-56 items-end justify-start p-0 relative shrink-0 w-full"
      data-name="Column Bar Style"
    >
      <div className="absolute left-[22.67px] size-2.5 top-[138.5px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
    </div>
  );
}

function Frame2609098() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle2 />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Mar</p>
      </div>
    </div>
  );
}

function ColumnBarStyle3() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-56 items-end justify-start p-0 relative shrink-0 w-full"
      data-name="Column Bar Style"
    >
      <div className="absolute left-[22px] size-2.5 top-[112.5px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
    </div>
  );
}

function Frame2609099() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle3 />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Apr</p>
      </div>
    </div>
  );
}

function ColumnBarStyle4() {
  return <div className="h-56 shrink-0 w-full" data-name="Column Bar Style" />;
}

function Frame2609100() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle4 />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">May</p>
      </div>
    </div>
  );
}

function ColumnBarStyle5() {
  return <div className="h-56 shrink-0 w-full" data-name="Column Bar Style" />;
}

function Frame2609102() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle5 />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Jun</p>
      </div>
    </div>
  );
}

function ColumnBarStyle6() {
  return <div className="h-56 shrink-0 w-full" data-name="Column Bar Style" />;
}

function Frame2609110() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle6 />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Jul</p>
      </div>
    </div>
  );
}

function ColumnBarStyle7() {
  return <div className="h-56 shrink-0 w-full" data-name="Column Bar Style" />;
}

function Frame2609112() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle7 />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Aug</p>
      </div>
    </div>
  );
}

function ColumnBarStyle8() {
  return <div className="h-56 shrink-0 w-full" data-name="Column Bar Style" />;
}

function Frame2609104() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col gap-4 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0">
      <ColumnBarStyle8 />
      <div
        className="font-['Noto_Sans:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#333333] text-[12px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[normal] whitespace-pre">Sep</p>
      </div>
    </div>
  );
}

function BarsCountainer() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-8 items-start justify-start mb-[-231px] pl-2.5 pr-6 py-0 relative shrink-0 w-[791px]"
      data-name="Bars Countainer"
    >
      <Frame2609096 />
      <Frame2609097 />
      <div className="absolute left-[383px] size-2.5 top-[121.5px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
      <div className="absolute left-[471px] size-2.5 top-[135.5px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
      <div className="absolute left-[559px] size-2.5 top-[83.5px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
      <div className="absolute left-[646px] size-2.5 top-[57.5px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
      <div className="absolute left-[734px] size-2.5 top-[107px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
      <div className="absolute left-[859.03px] size-2.5 top-[61px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
      <div className="absolute left-[977.53px] size-2.5 top-[110.59px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 108"
            r="5"
          />
        </svg>
      </div>
      <Frame2609098 />
      <Frame2609099 />
      <Frame2609100 />
      <Frame2609102 />
      <Frame2609110 />
      <Frame2609112 />
      <Frame2609104 />
      <div className="absolute h-[109px] left-6 top-[62px] w-[759.5px]">
        <div className="absolute bottom-[-0.9%] left-[-0.02%] right-[-0.02%] top-[-0.99%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 761 112"
          >
            <path
              d={svgPaths.p370da700}
              id="Vector 219"
              stroke="var(--stroke-0, #473BA7)"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame2609119() {
  return (
    <div className="box-border content-stretch flex flex-col h-[270px] items-end justify-center pb-[231px] pt-0 px-0 relative shrink-0 w-full">
      <TopValueCountainer />
      <BarsCountainer />
    </div>
  );
}

function Frame427319197() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2.5 items-center justify-start p-0 relative shrink-0">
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
            fill="var(--fill-0, #473BA7)"
            id="Ellipse 3"
            r="6"
          />
        </svg>
      </div>
      <div
        className="flex flex-col font-['Noto_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#5f5f5f] text-[16px] text-left text-nowrap tracking-[0.5px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[24px] whitespace-pre">
          SEC
        </p>
      </div>
      <div className="absolute h-0 left-[-5px] top-3 w-[22px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-2px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 22 2"
          >
            <line
              id="Line 14"
              stroke="var(--stroke-0, #473BA7)"
              strokeWidth="2"
              x2="22"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame427319193() {
  return (
    <div className="box-border content-stretch flex flex-row gap-3 items-start justify-start p-0 relative shrink-0">
      <Frame427319197 />
    </div>
  );
}

function Frame427319036() {
  return (
    <div className="box-border content-stretch flex flex-col gap-6 items-center justify-start p-0 relative shrink-0 w-full">
      <Frame2609119 />
      <Frame427319193 />
    </div>
  );
}

function Frame2608645() {
  return (
    <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center p-0 relative shrink-0 w-full">
      <Frame427319037 />
      <Frame427319036 />
    </div>
  );
}

export default function GlobalTimePicker() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-lg size-full"
      data-name="Global Time Picker"
    >
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-start overflow-clip p-[16px] relative size-full">
          <Frame2608645 />
          <div className="absolute h-0 left-20 top-[114px] w-[772px]">
            <div className="absolute bottom-[-0.75px] left-0 right-0 top-[-0.75px]">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 772 2"
              >
                <path
                  d="M0 1H772"
                  id="Vector 29"
                  stroke="var(--stroke-0, #FF0000)"
                  strokeDasharray="8 8"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}