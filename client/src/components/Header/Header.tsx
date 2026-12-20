import TabItem from "./TabItem";

const itemsArr = ["Home", "Pose", "Timer", "Settings", "Account", "Saved"]

export function Header() {
  return (
    <header className="min-h-12 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between px-4 py-2 text-zinc-200 select-none w-full bg-white">
      <div className="flex items-center space-x-2">
        <span className="font-bold tracking-wider text-4xl uppercase text-indigo-400">Drawngle</span>
      </div>
      <div className="flex gap-3">
        {itemsArr.map((item, index) => (
          <TabItem key={index} item={item}/>
        ))}
      </div>
      
    </header>
  );
}
