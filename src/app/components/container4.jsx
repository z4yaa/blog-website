import { Card } from "./card";

export const Container4 = () => {
  return (
    <div className="w-[1280px] h-[559.5px] bg-[#FDF9F1F2] flex justify-center">
      <div className="w-[1184px] h-[500px] flex flex-col border-b border-[#c4b8b883]  ">
        <div className="w-[1184px] h-[39px] flex justify-between border-b border-[#c4b8b883] items-center">
          <h1 className="text-[22px] font-['Newsreader'] text-[#1C1C17]">
            Curated Monographs
          </h1>
          <p className="text-[11px]  text-[#444748]">4 READINGS</p>
        </div>
        <div className="flex flex-row gap-[32px] mt-[40px] pb-[80px]">
          <Card
            title="On Deliberate Slowness in Modern Craftsmanship"
            url="https://www.bakerybits.co.uk/media/catalog/product/cache/1f83d78d2aeecf2b8915e51be751df5f/b/a/batter_bowl_sq_-1.jpg"
            brief="DESIGN · 5 MIN"
            body="Why the refusal to accelerate manual precision yields objects that age
        with…"
            author="ELENA ROSTOVA"
          />
          <Card
            url="https://blog.mesltd.ca/hubfs/Purchased_Images/photodune-5560277-digital-library-xs_2.jpg"
            brief="CULTURE · 8 MIN"
            title="The Ephemeral Nature of Digital Archives"
            body="Examining bit rot, ephemeral storage clouds, and our delicate
              collective…"
            author="MARC CHEN"
          />
          <Card
            url="https://bemysocial.com/wp-content/uploads/2022/02/FE35C80F-FC6C-4DE7-BA3A-44090D3E4DFC_1_201_a-scaled.jpeg"
            brief="VISUALS · 4 MIN"
            title="Typography as Ambient Atmosphere"
            body="How kerning, ligature weight, and leading construct the
              subconscious acoustic…"
            author="ARIA LINDQVIST"
          />
          <Card
            url="https://substackcdn.com/image/fetch/$s_!WDBx!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F4408754a-fcbe-4b97-89ca-1df5b339f5f0_2048x1543.jpeg"
            brief="TRAVEL · 6 MIN"
            title="Notes from a Hillside Studio in Kyoto"
            body="Reflections on timber joints, rainfall rhythm on copper gutters,
              and finding…"
            author="JULIAN VANCE"
          />
        </div>
      </div>
    </div>
  );
};
