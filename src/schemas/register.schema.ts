import { z } from "zod";

// Keep in sync with registerUserValidationSchema in
// backend/src/app/modules/Auth/auth.validation.ts (username, email, password).
const registerValidationSchema = z.object({
  username: z
    .string({ required_error: "Please enter your name!" })
    .trim()
    .min(1, "Please enter your name!"),
  email: z
    .string({ required_error: "Please enter your email address!" })
    .trim()
    .email("Please enter a valid email address!"),
  password: z
    .string({ required_error: "Password is required." })
    .min(6, "Must be at least 6 characters."),
});

export default registerValidationSchema;
