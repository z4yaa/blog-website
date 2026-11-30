export const Container7 = () => {
  return (
    <div className="w-[1280px] h-[330px] bg-[#ECE8E0] flex flex-col justify-center items-center ">
      <div className="w-[1184px] h-[143px]  flex gap-[24px] items-center">
        <div className="w-[378.67px] h-[114px]">
          <h1 className="text-[22px] font-[500] text-[#1C1C17] font-['Newsreader']">
            The Monograph
          </h1>
          <p className="text-[14px] font-[400] text-[#444748] mt-[8px]">
            An independent editorial quarterly exploring long-form architectural
            essays, continental criticism, and contemporary aesthetics.
          </p>
        </div>
        <div className="w-[378.67px] h-[114px] flex flex-col gap-[8px]">
          <h1 className="text-[11px] font-[600] text-[#444748]">
            CURATED INQUIRIES
          </h1>
          <div className="flex flex-row flex-wrap gap-[4px]">
            <div className="text-[11px] font-[600] flex items-center justify-center w-[141.8px] text-[#444748] h-[22px] bg-[#bdbbb8]">
              Architectural Theory
            </div>
            <div className="w-[158.47px] text-[11px] font-[600] flex items-center justify-center h-[22px] text-[#444748]  bg-[#bdbbb8]">
              Continental Philosophy
            </div>
            <div className="text-[11px] font-[600] flex items-center justify-center w-[94.94px] h-[22px] text-[#444748]  bg-[#bdbbb8]">
              Print Culture
            </div>
            <div className="text-[11px] font-[600] flex items-center justify-center w-[86.63px] h-[22px] text-[#444748]  bg-[#bdbbb8]">
              Typography
            </div>
            <div className="text-[11px] font-[600] flex items-center justify-center w-[107.97px] h-[22px] text-[#444748]  bg-[#bdbbb8]">
              Spatial Poetics
            </div>
          </div>
        </div>
        <div className="w-[378.67px] h-[114px]">
          <p className=" text-[#444748] text-[11px] font-[600]">
            THE READING DISPATCH
          </p>
          <p className=" text-[#444748] text-[14px] font-[400] mt-[8px]">
            Bi-weekly long-form selections and archival marginalia delivered to
            your inbox.
          </p>
          <div className="mt-[8px] flex gap-[12px] items-center">
            <input
              className="w-[270.47px] h-[40px] border border-[#C4C7C7] text-[#747878] bg-white pl-[5px]"
              type="text"
              placeholder="Your email address"
            />
            <button className="w-[104.2px] h-[32px] bg-black text-white text-[12px]">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>
      <div className="w-[1184px] h-[14px] flex justify-between flex-row mt-[48px]">
        <p className="text-[11px] font-[600] text-[#444748]">
          © 2025 The Monograph Publishing Group. All rights reserved.
        </p>
        <div className="text-[11px] font-[600] text-[#444748] flex gap-[16px]">
          <p>Colophon</p>
          <p>Index</p>
          <p>Syndication</p>
        </div>
      </div>
    </div>
  );
};
