type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export default function Container({ children, className = "", id }: ContainerProps) {
  return (
    <section
      id={id}
      className={`w-full max-w-[1120px] mx-auto px-4 sm:px-6 ${className}`}
    >
      {children}
    </section>
  );
}
