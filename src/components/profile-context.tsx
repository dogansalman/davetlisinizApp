import React, { useState } from 'react'

export const UserProfileContext = React.createContext({
  profile: false,
  setProfile: (profile) => {}
})

export const UserProfileProvider = (props) => {
  const [profile, setProfile] = useState(false);
  return (
    <UserProfileContext.Provider value={{profile, setProfile}}>
      {props.children}
    </UserProfileContext.Provider>
  )
}