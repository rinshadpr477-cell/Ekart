import React from 'react'
import { FaAngleDoubleLeft } from "react-icons/fa";
import { FaAngleDoubleRight } from "react-icons/fa";

function Pagination({cardPerPage,totalProducts,setCurrentPage,currentPage}) {
    let pages=[]
    for(let i=1;i<=Math.ceil((totalProducts/cardPerPage));i++){
        pages.push(i)
    }
  return (
    <div className='m-5 text-center'>

        <button  onClick={() => setCurrentPage(currentPage-1)} style={{background:'transparent',borderRadius:'10px'}} className='btn btn-light m-3' disabled={currentPage == 1 }><FaAngleDoubleLeft /></button>

        {
            pages.map(page=>(
                <button onClick={() => setCurrentPage(page)}className={`btn mx-1 $ {currentPage==page? 'bg-danger text-light':"}`}>{page}</button>
            ))
        }

        <button onClick={() => setCurrentPage(currentPage+1)} style={{background:'transparent',borderRadius:'10px'}} className='btn m-3'  disabled={currentPage == pages.length }><FaAngleDoubleRight /></button>
      
      
    </div>
  )
}

export default Pagination
