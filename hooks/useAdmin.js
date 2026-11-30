import { useContext } from "react";
import { AdminContext } from "../context/AdminProvider";

export default function useAdmin() {
  const context = useContext(AdminContext);
  if (!context) throw new Error("Admin components require AdminProvider.");
  return context;
}
