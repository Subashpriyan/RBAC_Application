import React from 'react'

const EditMember = () => {
  return (
    <div>
      <input type="text" placeholder='Enter Name' />
      <input type="email" placeholder='Enter Email' />
      <input type="number" placeholder='Enter Phone Number' />
      <select>
        <option>Admin</option>
        <option>Manager</option>
        <option>Member</option>
      </select>
      
    </div>
  )
}

export default EditMember
