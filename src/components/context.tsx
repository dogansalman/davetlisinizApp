import React, { Component } from 'react'
const UserContext = React.createContext({})

class UserProvider extends Component {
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
        <UserContext.Provider value={{visible,setVisible}}>
            {children}
        </UserContext.Provider>
      )
    }
  }

  export default UserContext
  
  export { UserProvider }