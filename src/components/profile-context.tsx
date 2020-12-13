import React, { useState } from 'react'
import {userModel} from '../model/user-model';
export const UserProfileContext = React.createContext({
  profile: new userModel(),
  setProfile: (profile) => {}
})

export const UserProfileProvider = (props) => {
  const [profile, setProfile] = useState(null);
  return (
    <UserProfileContext.Provider value={{profile, setProfile}}>
      {props.children}
    </UserProfileContext.Provider>
  )
}