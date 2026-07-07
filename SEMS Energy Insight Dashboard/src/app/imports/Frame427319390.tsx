import { useEffect, useState } from 'react';
import svgPaths from "./svg-z757ycowp5";

function TextContainer() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0"
      data-name="text-container"
    >
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[16px] text-center text-nowrap uppercase"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">Machine Name</p>
      </div>
    </div>
  );
}

function ContentContainer() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-0 relative shrink-0"
      data-name="content container"
    >
      <TextContainer />
    </div>
  );
}

function Wrapper() {
  return (
    <div
      className="bg-[#2764a8] box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[203px]"
      data-name="wrapper"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_2px_0px] border-solid inset-0 pointer-events-none"
      />
      <ContentContainer />
    </div>
  );
}

function TextContainer1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0"
      data-name="text-container"
    >
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[16px] text-left text-nowrap uppercase"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">STATUS</p>
      </div>
    </div>
  );
}

function ContentContainer1() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-row gap-2 grow items-center justify-center min-h-px min-w-px p-0 relative shrink-0"
      data-name="content container"
    >
      <TextContainer1 />
    </div>
  );
}

function Wrapper1() {
  return (
    <div
      className="bg-[#2764a8] box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[132px]"
      data-name="wrapper"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_2px_0px] border-solid inset-0 pointer-events-none"
      />
      <ContentContainer1 />
    </div>
  );
}

function TextContainer2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0"
      data-name="text-container"
    >
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[16px] text-left text-nowrap uppercase"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">Voltage</p>
      </div>
    </div>
  );
}

function ContentContainer2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-0 relative shrink-0 w-full"
      data-name="content container"
    >
      <TextContainer2 />
    </div>
  );
}

function Wrapper2() {
  return (
    <div
      className="basis-0 bg-[#2764a8] grow min-h-px min-w-px relative shrink-0 w-full"
      data-name="wrapper"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_0px_1.5px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-col items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[13px] items-center justify-center p-[12px] relative size-full">
          <ContentContainer2 />
        </div>
      </div>
    </div>
  );
}

function TextContainer3() {
  return (
    <div
      className="box-border content-stretch flex flex-row font-['Noto_Sans:SemiBold',_sans-serif] font-semibold gap-3 items-center justify-start leading-[0] p-0 relative shrink-0 text-[#ffffff] text-[16px] text-left text-nowrap uppercase"
      data-name="text-container"
    >
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">Peak</p>
      </div>
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">-</p>
      </div>
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          BASELINE
        </p>
      </div>
    </div>
  );
}

function ContentContainer3() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-3 items-center justify-center p-0 relative shrink-0"
      data-name="content container"
    >
      <TextContainer3 />
    </div>
  );
}

function Wrapper3() {
  return (
    <div
      className="basis-0 bg-[#193e68] grow h-full min-h-px min-w-px relative shrink-0"
      data-name="wrapper"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_1.5px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-col items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[13px] items-center justify-center p-[12px] relative size-full">
          <ContentContainer3 />
        </div>
      </div>
    </div>
  );
}

function TextContainer4() {
  return (
    <div
      className="box-border content-stretch flex flex-row font-['Noto_Sans:SemiBold',_sans-serif] font-semibold gap-3 items-center justify-start leading-[0] p-0 relative shrink-0 text-[#ffffff] text-[16px] text-left text-nowrap uppercase"
      data-name="text-container"
    >
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">Min</p>
      </div>
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">-</p>
      </div>
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          BASELINE
        </p>
      </div>
    </div>
  );
}

function ContentContainer4() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-0 relative shrink-0 w-full"
      data-name="content container"
    >
      <TextContainer4 />
    </div>
  );
}

function Wrapper4() {
  return (
    <div
      className="basis-0 bg-[#193e68] grow h-full min-h-px min-w-px relative shrink-0"
      data-name="wrapper"
    >
      <div className="flex flex-col items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[13px] items-center justify-center p-[12px] relative size-full">
          <ContentContainer4 />
        </div>
      </div>
    </div>
  );
}

function Frame427319392() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
      <Wrapper3 />
      <Wrapper4 />
    </div>
  );
}

function Frame427319391() {
  return (
    <div className="basis-0 bg-[#2764a8] grow h-[83px] min-h-px min-w-px relative shrink-0">
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_2px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-col items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col h-[83px] items-center justify-center pb-0.5 pl-0 pr-0.5 pt-1 relative w-full">
          <Wrapper2 />
          <Frame427319392 />
        </div>
      </div>
    </div>
  );
}

function TextContainer5() {
  return (
    <div
      className="box-border content-stretch flex flex-row font-['Noto_Sans:SemiBold',_sans-serif] font-semibold gap-3 items-center justify-start leading-[0] p-0 relative shrink-0 text-[#ffffff] text-[16px] text-left text-nowrap uppercase"
      data-name="text-container"
    >
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">
          Current
        </p>
      </div>
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">-</p>
      </div>
      <div
        className="relative shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] text-nowrap whitespace-pre">Peak</p>
      </div>
    </div>
  );
}

function ContentContainer5() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-0 relative shrink-0 w-full"
      data-name="content container"
    >
      <TextContainer5 />
    </div>
  );
}

function Wrapper5() {
  return (
    <div
      className="bg-[#2764a8] h-20 relative shrink-0 w-full"
      data-name="wrapper"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_0px_1.5px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-col items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[13px] h-20 items-center justify-center p-[12px] relative w-full">
          <ContentContainer5 />
        </div>
      </div>
    </div>
  );
}

function Frame427319395() {
  return (
    <div className="bg-[#2764a8] box-border content-stretch flex flex-col h-[83px] items-center justify-center pb-0.5 pl-0 pr-0.5 pt-1 relative shrink-0 w-[250px]">
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_2px_0px] border-solid inset-0 pointer-events-none"
      />
      <Wrapper5 />
    </div>
  );
}

function TextContainer6() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0"
      data-name="text-container"
    >
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[16px] text-left text-nowrap uppercase"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">PF</p>
      </div>
    </div>
  );
}

function ContentContainer6() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-0 relative shrink-0"
      data-name="content container"
    >
      <TextContainer6 />
    </div>
  );
}

function Wrapper6() {
  return (
    <div
      className="bg-[#2764a8] box-border content-stretch flex flex-row gap-2 h-full items-center justify-center pl-3 pr-2 py-3 relative shrink-0 w-[98px]"
      data-name="wrapper"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_0px_2px] border-solid inset-0 pointer-events-none"
      />
      <ContentContainer6 />
    </div>
  );
}

function Frame427318783() {
  return (
    <div className="box-border content-stretch flex flex-row h-[83px] items-start justify-start p-0 relative shrink-0 w-full">
      <Wrapper />
      <Wrapper1 />
      <Frame427319391 />
      <Frame427319395 />
      <Wrapper6 />
    </div>
  );
}

function TextContainer7() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">B IMM 1300 TA</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer7 />
    </div>
  );
}

function Container() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[203px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Content />
    </div>
  );
}

function Frame427319270() {
  return (
    <div className="bg-[#16a240] box-border content-stretch flex flex-col gap-[7.817px] items-center justify-center px-[11.725px] py-[3.908px] relative rounded-[3.908px] shrink-0 w-[62.534px]">
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[17.588px] text-center text-nowrap tracking-[0.0264px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          ON
        </p>
      </div>
    </div>
  );
}

function TextContainer8() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-[3.908px] items-start justify-center p-0 relative shrink-0 w-[62.534px]"
      data-name="text container"
    >
      <Frame427319270 />
    </div>
  );
}

function Content1() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer8 />
    </div>
  );
}

function Container1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[132px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Content1 />
    </div>
  );
}

function TextContainer9() {
  const [peakVoltage1, setPeakVoltage1] = useState(455);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random peak voltage between 440V and 470V
      const newVoltage = Math.floor(Math.random() * (470 - 440 + 1)) + 440;
      setPeakVoltage1(newVoltage);
    }, 60000); // Update every 60 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{peakVoltage1} V</p>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer9 />
    </div>
  );
}

function Container2() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content2 />
        </div>
      </div>
    </div>
  );
}

function TextContainer12() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">470 V</p>
      </div>
    </div>
  );
}

function Content5() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer12 />
    </div>
  );
}

function Container5() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content5 />
        </div>
      </div>
    </div>
  );
}

function Frame427319393() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      {[...Array(3).keys()].map((_, i) => (
        <Container2 key={i} />
      ))}
      <Container5 />
    </div>
  );
}

function TextContainer13() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">27.3 A</p>
      </div>
    </div>
  );
}

function Content6() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer13 />
    </div>
  );
}

function Container6() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content6 />
        </div>
      </div>
    </div>
  );
}

function Frame427319394() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-start p-0 relative shrink-0 w-[250px]">
      {[...Array(2).keys()].map((_, i) => (
        <Container6 key={i} />
      ))}
    </div>
  );
}

function TextContainer15() {
  const [pfValue, setPfValue] = useState(0.95);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random PF value between 0.30 and 1.00
      const newPfValue = (Math.random() * (1.00 - 0.30) + 0.30);
      setPfValue(newPfValue);
    }, 1500); // Update every 1.5 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{pfValue.toFixed(2)}</p>
      </div>
    </div>
  );
}

function Content8() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer15 />
    </div>
  );
}

function Container8() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-start p-[12px] relative shrink-0 w-[98px]"
      data-name="container"
    >
      <Content8 />
    </div>
  );
}

function Frame427318784() {
  return (
    <div className="basis-0 bg-[#ffffff] box-border content-stretch flex flex-row grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
      <Container />
      <Container1 />
      <Frame427319393 />
      <Frame427319394 />
      <Container8 />
    </div>
  );
}

function TextContainer16() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">B 1MM 2000T KM</p>
      </div>
    </div>
  );
}

function Content9() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer16 />
    </div>
  );
}

function Container9() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[203px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Content9 />
    </div>
  );
}

function Frame427319271() {
  return (
    <div className="bg-[#ce1b1e] box-border content-stretch flex flex-col gap-[7.817px] items-center justify-center px-[11.725px] py-[3.908px] relative rounded-[3.908px] shrink-0 w-[62.534px]">
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[17.588px] text-center text-nowrap tracking-[0.0264px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          OFF
        </p>
      </div>
    </div>
  );
}

function TextContainer17() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-[4.606px] items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <Frame427319271 />
    </div>
  );
}

function Content10() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer17 />
    </div>
  );
}

function Container10() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[132px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Content10 />
    </div>
  );
}

function TextContainer18() {
  const [peakVoltage2, setPeakVoltage2] = useState(462);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random peak voltage between 440V and 470V
      const newVoltage = Math.floor(Math.random() * (470 - 440 + 1)) + 440;
      setPeakVoltage2(newVoltage);
    }, 60000); // Update every 60 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{peakVoltage2} V</p>
      </div>
    </div>
  );
}

function TextContainer11() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">470 V</p>
      </div>
    </div>
  );
}

function Content11() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer11 />
    </div>
  );
}

function Container11() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content11 />
        </div>
      </div>
    </div>
  );
}

function TextContainer21() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">470 V</p>
      </div>
    </div>
  );
}

function Content14() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer21 />
    </div>
  );
}

function Container14() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content14 />
        </div>
      </div>
    </div>
  );
}

function Frame427319396() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      {[...Array(3).keys()].map((_, i) => (
        <Container11 key={i} />
      ))}
      <Container14 />
    </div>
  );
}

function TextContainer22() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">27.3 A</p>
      </div>
    </div>
  );
}

function Content15() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer22 />
    </div>
  );
}

function Container15() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content15 />
        </div>
      </div>
    </div>
  );
}

function Frame427319397() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-start p-0 relative shrink-0 w-[250px]">
      {[...Array(2).keys()].map((_, i) => (
        <Container15 key={i} />
      ))}
    </div>
  );
}

function TextContainer24() {
  const [pfValue2, setPfValue2] = useState(0.93);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random PF value between 0.30 and 1.00
      const newPfValue = (Math.random() * (1.00 - 0.30) + 0.30);
      setPfValue2(newPfValue);
    }, 1800); // Update every 1.8 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{pfValue2.toFixed(2)}</p>
      </div>
    </div>
  );
}

function Content17() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer24 />
    </div>
  );
}

function Container17() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-start p-[12px] relative shrink-0 w-[98px]"
      data-name="container"
    >
      <Content17 />
    </div>
  );
}

function Frame427318788() {
  return (
    <div className="basis-0 bg-[#ffffff] box-border content-stretch flex flex-row grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container9 />
      <Container10 />
      <Frame427319396 />
      <Frame427319397 />
      <Container17 />
    </div>
  );
}

function TextContainer25() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">
          B IIM 2300 TA ENGEL
        </p>
      </div>
    </div>
  );
}

function Content18() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer25 />
    </div>
  );
}

function Container18() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[203px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Content18 />
    </div>
  );
}

function Frame427319272() {
  return (
    <div className="bg-[#16a240] box-border content-stretch flex flex-col gap-[7.817px] items-center justify-center px-[11.725px] py-[3.908px] relative rounded-[3.908px] shrink-0 w-[62.534px]">
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[17.588px] text-center text-nowrap tracking-[0.0264px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          ON
        </p>
      </div>
    </div>
  );
}

function TextContainer26() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-[3.908px] items-start justify-center p-0 relative shrink-0 w-[62.534px]"
      data-name="text container"
    >
      <Frame427319272 />
    </div>
  );
}

function Container19() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[132px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <TextContainer26 />
    </div>
  );
}

function TextContainer27() {
  const [peakVoltage3, setPeakVoltage3] = useState(448);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random peak voltage between 440V and 470V
      const newVoltage = Math.floor(Math.random() * (470 - 440 + 1)) + 440;
      setPeakVoltage3(newVoltage);
    }, 60000); // Update every 60 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{peakVoltage3} V</p>
      </div>
    </div>
  );
}

function Content19() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer27 />
    </div>
  );
}

function Container20() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content19 />
        </div>
      </div>
    </div>
  );
}

function TextContainer30() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">470 V</p>
      </div>
    </div>
  );
}

function Content22() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer30 />
    </div>
  );
}

function Container23() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content22 />
        </div>
      </div>
    </div>
  );
}

function Frame427319398() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      {[...Array(3).keys()].map((_, i) => (
        <Container20 key={i} />
      ))}
      <Container23 />
    </div>
  );
}

function TextContainer31() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">27.3 A</p>
      </div>
    </div>
  );
}

function Content23() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer31 />
    </div>
  );
}

function Container24() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content23 />
        </div>
      </div>
    </div>
  );
}

function Frame427319399() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-start p-0 relative shrink-0 w-[250px]">
      {[...Array(2).keys()].map((_, i) => (
        <Container24 key={i} />
      ))}
    </div>
  );
}

function TextContainer33() {
  const [pfValue3, setPfValue3] = useState(0.88);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random PF value between 0.30 and 1.00
      const newPfValue = (Math.random() * (1.00 - 0.30) + 0.30);
      setPfValue3(newPfValue);
    }, 2100); // Update every 2.1 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{pfValue3.toFixed(2)}</p>
      </div>
    </div>
  );
}

function Content25() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer33 />
    </div>
  );
}

function Container26() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-start p-[12px] relative shrink-0 w-[98px]"
      data-name="container"
    >
      <Content25 />
    </div>
  );
}

function Frame427318786() {
  return (
    <div className="basis-0 bg-[#ffffff] box-border content-stretch flex flex-row grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container18 />
      <Container19 />
      <Frame427319398 />
      <Frame427319399 />
      <Container26 />
    </div>
  );
}

function TextContainer34() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">B IIM 2300 TA KM</p>
      </div>
    </div>
  );
}

function Content26() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer34 />
    </div>
  );
}

function Container27() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[203px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Content26 />
    </div>
  );
}

function Frame427319273() {
  return (
    <div className="bg-[#ce1b1e] box-border content-stretch flex flex-col gap-[7.817px] items-center justify-center px-[11.725px] py-[3.908px] relative rounded-[3.908px] shrink-0 w-[62.534px]">
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[17.588px] text-center text-nowrap tracking-[0.0264px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          OFF
        </p>
      </div>
    </div>
  );
}

function TextContainer35() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-[4.606px] items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <Frame427319273 />
    </div>
  );
}

function Content27() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer35 />
    </div>
  );
}

function Container28() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[132px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Content27 />
    </div>
  );
}

function TextContainer36() {
  const [peakVoltage4, setPeakVoltage4] = useState(465);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random peak voltage between 440V and 470V
      const newVoltage = Math.floor(Math.random() * (470 - 440 + 1)) + 440;
      setPeakVoltage4(newVoltage);
    }, 60000); // Update every 60 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{peakVoltage4} V</p>
      </div>
    </div>
  );
}

function Content28() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer36 />
    </div>
  );
}

function Container29() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content28 />
        </div>
      </div>
    </div>
  );
}

function TextContainer39() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">470 V</p>
      </div>
    </div>
  );
}

function Content31() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer39 />
    </div>
  );
}

function Container32() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content31 />
        </div>
      </div>
    </div>
  );
}

function Frame427319400() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      {[...Array(3).keys()].map((_, i) => (
        <Container29 key={i} />
      ))}
      <Container32 />
    </div>
  );
}

function TextContainer40() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">27.3 A</p>
      </div>
    </div>
  );
}

function Content32() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer40 />
    </div>
  );
}

function Container33() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content32 />
        </div>
      </div>
    </div>
  );
}

function Frame427319401() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-start p-0 relative shrink-0 w-[250px]">
      {[...Array(2).keys()].map((_, i) => (
        <Container33 key={i} />
      ))}
    </div>
  );
}

function TextContainer42() {
  const [pfValue4, setPfValue4] = useState(0.91);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random PF value between 0.30 and 1.00
      const newPfValue = (Math.random() * (1.00 - 0.30) + 0.30);
      setPfValue4(newPfValue);
    }, 2400); // Update every 2.4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{pfValue4.toFixed(2)}</p>
      </div>
    </div>
  );
}

function Content34() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer42 />
    </div>
  );
}

function Container35() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-start p-[12px] relative shrink-0 w-[98px]"
      data-name="container"
    >
      <Content34 />
    </div>
  );
}

function Frame427318785() {
  return (
    <div className="basis-0 bg-[#ffffff] box-border content-stretch flex flex-row grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container27 />
      <Container28 />
      <Frame427319400 />
      <Frame427319401 />
      <Container35 />
    </div>
  );
}

function TextContainer43() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">KTX IMG</p>
      </div>
    </div>
  );
}

function Content35() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer43 />
    </div>
  );
}

function Container36() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[203px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Content35 />
    </div>
  );
}

function Frame427319274() {
  return (
    <div className="bg-[#16a240] box-border content-stretch flex flex-col gap-[7.817px] items-center justify-center px-[11.725px] py-[3.908px] relative rounded-[3.908px] shrink-0 w-[62.534px]">
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#ffffff] text-[17.588px] text-center text-nowrap tracking-[0.0264px]"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          ON
        </p>
      </div>
    </div>
  );
}

function TextContainer44() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-[3.908px] items-start justify-center p-0 relative shrink-0 w-[62.534px]"
      data-name="text container"
    >
      <Frame427319274 />
    </div>
  );
}

function Container37() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-center p-[12px] relative shrink-0 w-[132px]"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <TextContainer44 />
    </div>
  );
}

function TextContainer45() {
  const [peakVoltage5, setPeakVoltage5] = useState(452);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random peak voltage between 440V and 470V
      const newVoltage = Math.floor(Math.random() * (470 - 440 + 1)) + 440;
      setPeakVoltage5(newVoltage);
    }, 60000); // Update every 60 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{peakVoltage5} V</p>
      </div>
    </div>
  );
}

function Content36() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer45 />
    </div>
  );
}

function Container38() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content36 />
        </div>
      </div>
    </div>
  );
}

function TextContainer48() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">470 V</p>
      </div>
    </div>
  );
}

function Content39() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer48 />
    </div>
  );
}

function Container41() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content39 />
        </div>
      </div>
    </div>
  );
}

function Frame427319402() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow h-full items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      {[...Array(3).keys()].map((_, i) => (
        <Container38 key={i} />
      ))}
      <Container41 />
    </div>
  );
}

function TextContainer49() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">27.3 A</p>
      </div>
    </div>
  );
}

function Content40() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer49 />
    </div>
  );
}

function Container42() {
  return (
    <div
      className="basis-0 grow h-full min-h-px min-w-px relative shrink-0"
      data-name="container"
    >
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[0px_2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="flex flex-row items-center justify-center relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-[12px] relative size-full">
          <Content40 />
        </div>
      </div>
    </div>
  );
}

function Frame427319403() {
  return (
    <div className="box-border content-stretch flex flex-row h-full items-center justify-start p-0 relative shrink-0 w-[250px]">
      {[...Array(2).keys()].map((_, i) => (
        <Container42 key={i} />
      ))}
    </div>
  );
}

function TextContainer51() {
  const [pfValue5, setPfValue5] = useState(0.86);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate a random PF value between 0.30 and 1.00
      const newPfValue = (Math.random() * (1.00 - 0.30) + 0.30);
      setPfValue5(newPfValue);
    }, 2700); // Update every 2.7 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="box-border content-stretch flex flex-row gap-1 items-start justify-center p-0 relative shrink-0"
      data-name="text container"
    >
      <div
        className="font-['Noto_Sans:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#2f4256] text-[16px] text-left text-nowrap"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="block leading-[20px] whitespace-pre">{pfValue5.toFixed(2)}</p>
      </div>
    </div>
  );
}

function Content42() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col grow h-full items-center justify-between min-h-px min-w-px p-0 relative shrink-0"
      data-name="content"
    >
      <TextContainer51 />
    </div>
  );
}

function Container44() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 h-full items-center justify-start p-[12px] relative shrink-0 w-[98px]"
      data-name="container"
    >
      <Content42 />
    </div>
  );
}

function Frame427318789() {
  return (
    <div className="basis-0 bg-[#ffffff] box-border content-stretch flex flex-row grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0 w-full">
      <div
        aria-hidden="true"
        className="absolute border-[#d6dde4] border-[2px_0px_0px] border-solid inset-0 pointer-events-none"
      />
      <Container36 />
      <Container37 />
      <Frame427319402 />
      <Frame427319403 />
      <Container44 />
    </div>
  );
}

function ArrowDropUp() {
  return (
    <div
      className="relative shrink-0 size-[17.028px]"
      data-name="arrow_drop_up"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 32 32"
      >
        <g id="arrow_drop_up" opacity="0">
          <mask
            height="18"
            id="mask0_20_1190"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="18"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="17.0283"
              id="Bounding box"
              width="17.0283"
            />
          </mask>
          <g mask="url(#mask0_20_1190)">
            <path
              d={svgPaths.p6271000}
              fill="var(--fill-0, #505050)"
              id="arrow_drop_up_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame2609023() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row grow items-start justify-between min-h-px min-w-px p-0 relative shrink-0 w-1.5">
      <div className="basis-0 bg-[#c1c1c1] grow h-[135px] min-h-px min-w-px rounded-[6.5px] shrink-0" />
    </div>
  );
}

function ArrowDropUp1() {
  return (
    <div className="relative size-[17.028px]" data-name="arrow_drop_up">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 32 32"
      >
        <g id="arrow_drop_up" opacity="0">
          <mask
            height="18"
            id="mask0_20_1218"
            maskUnits="userSpaceOnUse"
            style={{ maskType: "alpha" }}
            width="18"
            x="0"
            y="0"
          >
            <rect
              fill="var(--fill-0, #D9D9D9)"
              height="17.0283"
              id="Bounding box"
              width="17.0283"
            />
          </mask>
          <g mask="url(#mask0_20_1218)">
            <path
              d={svgPaths.p6271000}
              fill="var(--fill-0, #505050)"
              id="arrow_drop_up_2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ScrollBar() {
  return (
    <div
      className="box-border content-stretch flex flex-col h-40 items-center justify-between p-0 relative w-[17px]"
      data-name="Scroll Bar"
    >
      <ArrowDropUp />
      <Frame2609023 />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg]">
          <ArrowDropUp1 />
        </div>
      </div>
    </div>
  );
}

function Frame427318787() {
  return (
    <div className="w-full min-w-[1148px] h-[370px] rounded relative overflow-x-auto">
      <div className="box-border content-stretch flex flex-col h-[370px] items-start justify-start p-0 relative w-[1148px] border-2 border-[#d6dde4] border-solid rounded-md">
        <Frame427318783 />
        <Frame427318784 />
        <Frame427318788 />
        <Frame427318786 />
        <Frame427318785 />
        <Frame427318789 />
      </div>
    </div>
  );
}

export default function Frame427319390() {
  return (
    <div className="bg-[#ffffff] relative rounded-lg w-full min-h-[450px] flex flex-col">
      <div
        className="font-['Noto_Sans:SemiBold',_sans-serif] font-semibold leading-[0] px-4 py-4 text-[#333333] text-[20px] text-left text-nowrap tracking-[0.03px] flex-shrink-0"
        style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
      >
        <p className="adjustLetterSpacing block leading-[28px] whitespace-pre">
          Machine Wise Status
        </p>
      </div>
      <div className="flex-1 px-4 pb-4">
        <Frame427318787 />
      </div>
    </div>
  );
}