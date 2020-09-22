import React, { Component } from 'react'
const LoaderContext = React.createContext({})

class LoaderProvider extends Component {

    // Context state
    state = {
      visible: false,
    }
  
    // Method to update state
    setVisible = (visible) => {
      this.setState((prevState) => ({ 'visible': visible }))
    }
  
    render() {
      const { children } = this.props
      const { visible } = this.state
      const { setVisible } = this
  
      return (
        <LoaderContext.Provider value={{visible,setVisible}}>
            {children}
        </LoaderContext.Provider>
      )
    }
  }

  export default LoaderContext
  
  export { LoaderProvider }