import { cn } from "@/lib/utils";

const Title = ({children, className}:{
    children: React.ReactNode;
    className?: string;
}) => {
  return (
      <h2 className={cn("text-2xl md:text-3xl font-bold text-dark-blue-color capitalize tracking-wider font-sans", className)}>
        {children}
      </h2>
  )
}

const Subtitle = ({children, className}:{
    children: React.ReactNode;
    className?: string;
}) => {
  return (
      <h3 className={cn("text-lg font-semibold text-gray-900 font-poppins", className)}>
        {children}
      </h3>
  )
}

const Subtext = ({children, className}:{
    children: React.ReactNode;
    className?: string;
}) => {
  return (
    <p className={cn("text-gray-600 text-[15px] font-medium", className)}>
      {children}
    </p>
  )
}

export {Title, Subtitle, Subtext}

