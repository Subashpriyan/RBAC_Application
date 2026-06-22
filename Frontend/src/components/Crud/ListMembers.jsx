import React from 'react'
import EditMember from './EditMember'

const ListMembers = () => {
  return (
    <>
    <div>
      <input type="text" placeholder='Search' />
      <button>Search</button>
    </div>

    <div>
       <ul>
        <li>Name : </li>
        <li>Email : </li>
        <li>Phone : </li>
        <li>Role : </li>
        <li>Status : </li>
        <li>Created Date : </li>
        <li><Link to="/editMember">edit</Link></li>
        <li><Link to="/deleteMember">Delete</Link></li>
       </ul>
    </div>
    </>
  )
}

export default ListMembers
