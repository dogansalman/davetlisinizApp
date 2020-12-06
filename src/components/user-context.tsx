import React from 'react';
import {userModel} from '../model/user-model'

const UserContext = React.createContext({});
class UserProvider extends React.Component{

    state = {
        user: new userModel()
    }

    setUser = (user) => {
        this.setState({user: user});
    }
    
    render() {
        const { children } = this.props
        const { user } = this.state
        const { setUser } = this

        return (
        <UserContext.Provider value={{user,setUser}}>
            {children}
        </UserContext.Provider>
        )
    }
}

export default UserContext
  
export { UserProvider }