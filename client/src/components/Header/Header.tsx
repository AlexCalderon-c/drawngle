import TabItem from "./TabItem";
import logoItem from "../../assets/logo/drawngle-logo.png"

const itemsArr = ["Home", "Pose", "Timer", "Settings", "Account", "Saved"]

export function Header() {
  return (
    <header className="max-h-12 bg-[#fffef0] border-b border-zinc-800 flex items-center justify-between p-10 text-zinc-200 select-none w-full overflow-hidden">
      <div className="flex items-center space-x-2">
        <div className="font-bold tracking-wider flex items-center">
          <img src={logoItem} alt="drawngle logo" width={200}/>
          <div className="flex gap-3">
            {itemsArr.map((item, index) => (
              <TabItem key={index} item={item}/>
            ))}
          </div>
        </div>
      </div>
      <div className="flex gap-3">
        
      </div>
      
    </header>
  );
}
