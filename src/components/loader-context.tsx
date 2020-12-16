import React, { useState } from 'react'

export const LoaderContext = React.createContext({
  visible: false,
  setVisible: (visible) => {}
})

export const LoaderProvider = (props) => {

  const [visible, setVisible] = useState(false)

  return (
    <LoaderContext.Provider value={{visible, setVisible}}>
      {props.children}
    </LoaderContext.Provider>
  )
}
