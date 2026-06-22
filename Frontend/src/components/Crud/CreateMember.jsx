import React from 'react'

const CreateMember = () => {
  return (
    <div>
      <input type="text" placeholder='Enter Name' />
      <input type="email" placeholder='Enter Email' />
      <input type="number" placeholder='Enter Phone Number' />
      <select name="role">
        <option>Admin</option>
        <option>Manager</option>
        <option>Member</option>
      </select>
    </div>
  )
}

export default CreateMember
