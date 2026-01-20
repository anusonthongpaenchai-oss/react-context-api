import { createContext} from "react";

export const userDataContext = createContext({})

export function UserDataProvider({ children }) {
    const userData = {
        username: "John",
        avatar: "https://placedog.net/100/100",
        level: "platinum",
    };
 
    return ( 
        <userDataContext.Provider value={userData}>
            {children}
        </userDataContext.Provider>
    );
}
