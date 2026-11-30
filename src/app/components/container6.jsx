export const Container6 = () => {
  return (
    <div className="w-[1280px] h-[463px] bg-[#FDF9F1F2] flex justify-center items-center">
      <div className="w-[672px] h-[271px] flex items-center text-center flex-col">
        <p className="text-[11px] text-[#444748] font-[600]  ">
          CORRESPONDENCE
        </p>
        <h1 className="text-[28px] text-[#1C1C17] font-[500] font-['Newsreader'] mt-[12px] ">
          The Reading Dispatch
        </h1>
        <p className=" w-[430.84px] h-[44px] text-[14px] text-[#444748] font-[400]  mt-[12px] ">
          Receive selected unreleased essays, curatorial bibliographies, and
          typography notes directly into your mailbox.
        </p>
        <div className="mt-[32px] flex gap-[12px]">
          <input
            className="w-[315.84px] h-[43px] border-b border-[#c4b8b883] text-[#747878]"
            type="text"
            placeholder="Enter your email address"
          />
          <button className="w-[120.16px] h-[43px] border border-[#1C1C17]  text-[#1C1C17] text-[11px]">
            SUBSCRIBE
          </button>
        </div>
        <p className=" text-[11px] text-[#444748] font-[600]  mt-[12px]">
          DISPATCHED FORTNIGHTLY. NO SPAM, EVER.
        </p>
      </div>
    </div>
  );
};
