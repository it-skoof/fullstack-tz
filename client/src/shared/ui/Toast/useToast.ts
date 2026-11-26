import { useContext } from "react";
import { ToastContext } from "./Toast";

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      'ошибка тост-провайдера'
    );
  }

  return context;
}