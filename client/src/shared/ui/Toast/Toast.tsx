import { createContext, ReactNode, useCallback, useState } from "react";
import { ToastContextValue, ToastItem, ToastOptions } from "./types";
import { CloseButton, Content, Description, Indicator, Title, ToastRoot, ToastViewport } from "./toast.style";
import * as ToastPrimitive from "@radix-ui/react-toast";

export const ToastContext = createContext<ToastContextValue | null>(null);


export function ToastProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = useCallback((options: ToastOptions) => {
    const id = crypto.randomUUID();

    setToasts((prev) => [
      ...prev,
      {
        id,
        type: 'info',
        duration: 4000,
        ...options,
        open: true,
      },
    ]);
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, open: false }
          : item
      )
    );
  }, []);

  const dismissAll = useCallback(() => {
    setToasts((prev) =>
      prev.map((item) => ({
        ...item,
        open: false,
      }))
    );
  }, []);

  const handleOpenChange = useCallback(
    (id: string, open: boolean) => {
      if (!open) {
        setToasts((prev) =>
          prev.filter((item) => item.id !== id)
        );
      }
    },
    []
  );

  return (
    <ToastContext.Provider
      value={{ toast, dismiss, dismissAll }}
    >
      <ToastPrimitive.Provider
        swipeDirection="right"
        duration={4000}
        swipeThreshold={80}
      >
        {children}

        {toasts.map((item) => (
          <ToastRoot
            key={item.id}
            $type={item.type ?? 'info'}
            open={Boolean(item.open)}
            duration={item.duration}
            onOpenChange={(open) =>
              handleOpenChange(item.id, open)
            }
          >
            <Indicator
              $type={item.type ?? 'info'}
            />

            <Content>
              <Title>{item.title}</Title>

              {item.description && (
                <Description>
                  {item.description}
                </Description>
              )}
            </Content>

            <CloseButton aria-label="Закрыть">
              ×
            </CloseButton>
          </ToastRoot>
        ))}

        <ToastViewport />
      </ToastPrimitive.Provider>
    </ToastContext.Provider>
  );
}