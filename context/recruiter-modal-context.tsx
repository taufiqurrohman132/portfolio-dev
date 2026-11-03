"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { RecruiterCheatSheet } from "@/components/sub/recruiter-cheat-sheet";

interface RecruiterModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const RecruiterModalContext = createContext<RecruiterModalContextType>({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export const RecruiterModalProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <RecruiterModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
      <RecruiterCheatSheet isOpen={isOpen} onClose={closeModal} />
    </RecruiterModalContext.Provider>
  );
};

export const useRecruiterModal = () => useContext(RecruiterModalContext);
