import React, { ElementType } from "react";

type TextOwnProp<E extends ElementType> = {
  size?: "sm" | "lg" | "md";
  color?: "primary" | "secondary";
  children: React.ReactNode;
  As?: E;
};

type TextProp<E extends ElementType> = TextOwnProp<E> &
  Omit<React.ComponentProps<E>, keyof TextOwnProp<E>>;

const Text = <E extends React.ElementType>({
  size,
  color,
  children,
  As,
}: TextProp<E>) => {
  const Component = As || "div";
  return (
    <>
      <Component className={`class-with-${size}-${color}`}>
        {children}
      </Component>
    </>
  );
};

export default Text;
