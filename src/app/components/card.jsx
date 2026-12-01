export const Card = (props) => {
  return (
    <div>
      <img
        className="w-[272px] h-[170px] object-cover "
        src={props.url}
        alt=""
      />
      <p className="text-[11px] text-[#444748] mt-[15px] font-[600]">
        {props.brief}
      </p>
      <h1 className="text-[22px] text-[#1C1C17] font-['Newsreader'] mt-[6px]">
        {props.title}
      </h1>
      <p className="text-[14px] text-[#444748] mt-[6px]">{props.body}</p>
      <p className="text-[11px] text-[#444748] mt-[14px] font-[600]">
        {props.author}
      </p>
    </div>
  );
};
