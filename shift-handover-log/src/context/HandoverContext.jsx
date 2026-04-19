import { createContext, useState } from "react";

export const HandoverContext = createContext();

export const HandoverProvider = ({ children }) => {
  const [handovers, setHandovers] = useState([]);

  const addHandover = (handover) => {
    setHandovers([...handovers, handover]);
  };

  const deleteHandover = (id) => {
    setHandovers(handovers.filter(h => h.id !== id));
  };

  return (
    <HandoverContext.Provider value={{ handovers, addHandover, deleteHandover }}>
      {children}
    </HandoverContext.Provider>
  );
};
