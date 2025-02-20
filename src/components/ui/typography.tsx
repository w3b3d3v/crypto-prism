import React from "react";
import { tv } from "tailwind-variants";

const textRoot = tv({
  base: ["leading-normal"],
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "text-3xl",
      "4xl": "text-4xl",
    },
    font: {
      inter: "font-sans",
      valocracy: "font-valocracy",
    },
    weight: {
      default: "font-normal",
      strong: "font-bold",
    },
    color: {
      default: "text-white",
      muted: "text-muted-foreground",
      dimmed: "text-gray-400",
      valocracy: "text-primary",
      alert: "text-red-400",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
    },
    wrap: {
      wrap: "whitespace-normal",
      nowrap: "whitespace-nowrap",
    },
  },
  defaultVariants: {
    size: "md",
    weight: "default",
    color: "default",
    align: "left",
    wrap: "wrap",
    font: "inter",
  },
});

type TextTag = "p" | "span" | "div" | "footer";

type TextProps = {
  as?: TextTag;
  children: React.ReactNode;
  className?: string;
  size?: keyof typeof textRoot.variants.size;
  weight?: keyof typeof textRoot.variants.weight;
  color?: keyof typeof textRoot.variants.color;
  align?: keyof typeof textRoot.variants.align;
  wrap?: keyof typeof textRoot.variants.wrap;
  font?: keyof typeof textRoot.variants.font;
};

export const Text: React.FC<TextProps> = ({
  children,
  as = "span",
  size,
  weight,
  color,
  align,
  wrap,
  font,
  className = "",
}) => {
  const TextTag = as;
  const classes = `${textRoot({
    size,
    weight,
    color,
    align,
    wrap,
    font,
  })} ${className}`;

  return <TextTag className={classes}>{children}</TextTag>;
};

const titleRoot = tv({
  base: ["font-sans", "leading-tight"],
  variants: {
    size: {
      xs: "text-xs",
      sm: "text-sm",
      md: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl",
      "3xl": "lg:text-3xl text-xl",
      "4xl": "lg:text-4xl text-2xl",
    },
    color: {
      default: "text-white",
      muted: "text-muted-foreground",
      dimmed: "text-gray-400",
      valocracy: "text-primary",
      alert: "text-red-400",
    },
    weight: {
      light: "font-light",
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    },
  },
  defaultVariants: {
    size: "md",
    weight: "normal",
    color: "default",
  },
});

type TitleProps = {
  children: React.ReactNode;
  type?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  size?: keyof typeof titleRoot.variants.size;
  weight?: keyof typeof titleRoot.variants.weight;
  color?: keyof typeof titleRoot.variants.color;
  className?: string;
};

export const Title: React.FC<TitleProps> = ({
  type = "h1",
  children,
  size = "md",
  weight = "normal",
  color = "default",
  className = "",
}) => {
  const TitleTag = type as keyof JSX.IntrinsicElements;
  const classes = `${titleRoot({ size, weight, color })} ${className}`;

  return <TitleTag className={classes}>{children}</TitleTag>;
};
