import React from 'react'

export default function Button(props) {
  return (
    <>
    <button className='p-[8px_25px] rounded-4xl bg-primary text-white capitalize border-2 cursor-pointer shadow-cyan-50 hover:bg-transparent hover:text-black hover:border-primary duration-200'>{props.value}</button>
    </>
  )
}
