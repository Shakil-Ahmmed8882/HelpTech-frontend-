"use client";

import { IInput } from "@/src/types";
import { Input } from "@nextui-org/input";
import { ReactNode } from "react";
import { useFormContext } from "react-hook-form";

interface IProps extends IInput {
  placeholder?: string;
  endContent?: ReactNode;
}

export default function HTInput({
  variant = "bordered",
  className = "",
  size = "md",
  required = false,
  type = "text",
  label,
  name,
  placeholder,
  endContent,
  ...props
}: IProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <Input
      {...register(name)}
      className={`${className}`}
      errorMessage={errors[name] ? (errors[name]!.message as string) : ""}
      isInvalid={!!errors[name]}
      label={label}
      placeholder={placeholder}
      endContent={endContent}
      required={required}
      size={size}
      type={type}
      variant={variant}
    />
  );
}
