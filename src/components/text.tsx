import { cn } from "@/lib/utils";
import Container from "./Container";

const Title = ({children, className}:{
    children: React.ReactNode;
    className?: string;
}) => {
  return (
    <Container>
    <h2 className={cn("text-2xl md:text-3xl font-bold text-dark-blue-color capitalize tracking-wider", className)}>
      {children}
    </h2>
    </Container>
  )
}

export {Title}

