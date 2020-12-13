import React, { useState, useEffect } from 'react'

export const LoaderContext = React.createContext({
  visible: false,
  setVisible: (visible) => {}
})

export const LoaderProvider = (props) => {

  const [visible, setVisible] = useState(false)
  useEffect(() => {
    console.log("UPDATED LOADER")
  }, [visible])
  return (
    <LoaderContext.Provider value={{visible, setVisible}}>
      {props.children}
    </LoaderContext.Provider>
  )
}
