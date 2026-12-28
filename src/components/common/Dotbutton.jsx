import React from 'react'

export default function Dotbutton(props) {
  return (
    <>
    <button className='flex items-center gap-2 text-[14px] font-semibold border-[1px] border-solid border-red-200 bg-white shadow-2xs rounded-[99px] p-[4px_15px]'><div className='w-2 h-2 bg-primary rounded-[50%]'/>{props.value}</button>
    </>
  )
}
