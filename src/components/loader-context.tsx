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

// class LoaderProvider extends Component {

//     // Context state
//     state = {
//       visible: false,
//     }
  
//     // Method to update state
//     setVisible = (visible) => {
//       this.setState((prevState) => ({ 'visible': visible }))
//     }
  
//     render() {
//       const { children } = this.props
//       const { visible } = this.state
//       const { setVisible } = this
  
//       return (
//         <LoaderContext.Provider value={{visible,setVisible}}>
//             {children}
//         </LoaderContext.Provider>
//       )
//     }
//   }

//   export default LoaderContext
  
//   export { LoaderProvider }