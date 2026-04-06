"use client";

import { useState } from "react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "./input-group";

export const PasswordInput = ({
  className,
  type,
  ...props
}: React.ComponentProps<"input">) => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <InputGroup className={className}>
      <InputGroupInput
        type={showPassword ? "text" : "password"}
        {...props}
      ></InputGroupInput>
      <InputGroupAddon align="inline-end">
        <InputGroupButton onClick={togglePasswordVisibility}>
          {showPassword ? "Hide" : "Show"}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
};
