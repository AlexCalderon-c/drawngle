import TabItem from "./TabItem";
import logoItem from "../../assets/logo/drawngle-logo.png"

const itemsArr = ["Home", "Pose", "Timer", "Settings", "Account", "Saved"]

export function Header() {
  return (
    <header className="max-h-12 bg-[#fffef0] border-b border-zinc-800 flex items-center justify-between p-10 text-zinc-200 select-none w-full overflow-hidden">
      <div className="flex items-center space-x-2">
        <div className="font-bold tracking-wider flex items-center justify-between">
          <img src={logoItem} alt="drawngle logo" width={200}/>
          <div className="flex gap-3">
            {itemsArr.map((item, index) => (
              <TabItem key={index} item={item}/>
            ))}
          </div>
        </div>
      </div>
      <div className="w-50 h-11 border border-[#11100f] cursor-pointer flex justify-center bg-[#11100f] rounded-[12px_240px_15px_210px/210px_15px_200px_12px] items-center hover:bg-transparent hover:text-[#11100f] text-[#fffef0] hover:rounded-[12px_240px_15px_210px/0px_25px_240px_12px] transition-all">
        Log in
      </div>
      
    </header>
  );
}
