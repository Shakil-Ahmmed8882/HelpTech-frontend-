"use client";

import { ReactNode } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

interface formConfig {
  defaultValues?: Record<string, any>;
  resolver?: any;
}

interface IProps extends formConfig {
  children: ReactNode;
  onSubmit: SubmitHandler<any>;
  noValidate?: boolean;
  className?: string;
}

export default function HTForm({
  children,
  onSubmit,
  defaultValues,
  resolver,
  noValidate = false,
  className,
}: IProps) {
  const formConfig: formConfig = {};

  if (!!defaultValues) {
    formConfig["defaultValues"] = defaultValues;
  }

  if (!!resolver) {
    formConfig["resolver"] = resolver;
  }

  const methods = useForm(formConfig);

  const submitHandler = methods.handleSubmit;

  return (
    <FormProvider {...methods}>
      <form className={className} method="post" noValidate={noValidate} onSubmit={submitHandler(onSubmit)}>{children}</form>
    </FormProvider>
  );
}
