import React from 'react'

interface ItemProps {
    key: number,
    item: string
}
function TabItem({item}: ItemProps) {
  return (
    <div className='w-11 h-11 border border-black cursor-pointer flex justify-center rounded-[12px_240px_15px_210px/210px_15px_200px_12px] items-center shadow-[5px_5px_0px_#000] hover:bg-[#dcdbce] hover:rounded-[12px_240px_15px_210px/0px_25px_240px_12px] transition-all text-black'>+</div>
  )
}

export default TabItem