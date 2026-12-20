import React from 'react'

interface ItemProps {
    key: number,
    item: string
}
function TabItem({item}: ItemProps) {
  return (
    <div className='w-11 h-11 border border-white cursor-pointer flex justify-center items-center shadow-[2px_2px_0px_#fff] hover:bg-white transition-colors'>+</div>
  )
}

export default TabItem