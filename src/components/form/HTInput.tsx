"use client";

import { IInput } from "@/src/types";
import { Input } from "@nextui-org/input";
import type { ComponentProps, ReactNode } from "react";
import { useFormContext } from "react-hook-form";

interface IProps extends Omit<IInput, "label"> {
  label?: string;
  placeholder?: string;
  endContent?: ReactNode;
  id?: string;
  classNames?: ComponentProps<typeof Input>["classNames"];
  tall?: boolean;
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
  tall = false,
}: IProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <Input
      {...register(name)}
      className={`${className}`}
      classNames={tall ? { ...classNames, inputWrapper: `h-[52px] min-h-[52px] rounded-xl ${classNames?.inputWrapper ?? ""}`, input: `text-[15px] ${classNames?.input ?? ""}` } : classNames}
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
