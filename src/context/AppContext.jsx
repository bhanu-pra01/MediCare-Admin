import { createContext } from "react";

export const AppContext = createContext()

const AppContextProvider = ({ children }) => {
    
const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, '0');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 
                   'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  };
    
    const value = {
         formatDate
    }

    return (
        <AppContext.Provider value={value}>
        {children}
        </AppContext.Provider>
    );

}

export default AppContextProvider;