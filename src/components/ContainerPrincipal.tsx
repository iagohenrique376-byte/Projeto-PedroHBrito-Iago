import { ReactNode } from "react";


interface ContainerProps {
  children: ReactNode;
}


export default function ContainerPrincipal({ children }: ContainerProps) {
  return (
    /* Mudamos de grid para flex flex-col e adicionamos items-center */
    <main className="max-w-7xl mx-auto p-4 md:p-8 flex flex-col items-center gap-8 min-h-[calc(100vh-300px)] w-full">
      {children}
    </main>
  );
}



