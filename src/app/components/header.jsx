export const Header = () => {
  return (
    <div className="w-[1280px] h-[81px] bg-[#FDF9F1F2] flex items-center justify-center gap-[196.4px] border-b border-[#c4b8b883]">
      <h1 className="font-[500] text-[28px] text-[#1C1C17] font-['Newsreader']">
        The Monograph
      </h1>
      <div className="text-[#444748] flex justify-center items-center gap-[32px] text-[16px]">
        <p className="border-b-1 border-[#1C1C17] ">ESSAYS</p>
        <p>ARCHIVE</p>
        <p>ABOUT</p>
        <p>NEWSLETTER</p>
        <p>SEARCH</p>
      </div>
      <p className="text-[#444748] flex justify-center items-center text-[16px] ">
        CONTACT
      </p>
    </div>
  );
};
