"use client";

import { IInput } from "@/src/types";
import { Input } from "@nextui-org/input";
import type { ComponentProps, ReactNode } from "react";
import { useFormContext } from "react-hook-form";

interface IProps extends IInput {
  placeholder?: string;
  endContent?: ReactNode;
  id?: string;
  classNames?: ComponentProps<typeof Input>["classNames"];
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
  disabled,
  id,
  classNames,
}: IProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <Input
      {...register(name)}
      className={`${className}`}
      classNames={classNames}
      errorMessage={errors[name] ? (errors[name]!.message as string) : ""}
      id={id}
      isInvalid={!!errors[name]}
      isDisabled={disabled}
      label={label || undefined}
      placeholder={placeholder}
      endContent={endContent}
      required={required}
      size={size}
      type={type}
      variant={variant}
    />
  );
}
