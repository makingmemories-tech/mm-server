import z from "zod";

const SignupWithEmailValidation = z.object({
    email: z.string(),
    password: z.string().min(8),
});

const LoginWithEmailValidation = z.object({
    email: z.string(),
    password: z.string(),
});

export {
    SignupWithEmailValidation,
    LoginWithEmailValidation,
}