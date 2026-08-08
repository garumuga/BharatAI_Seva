import {
    Button,
    TextField,
    Stack
} from "@mui/material";

import {
    useForm
} from "react-hook-form";

import {
    zodResolver
} from "@hookform/resolvers/zod";

import {
    loginSchema,
    LoginForm
} from "../schemas/loginSchema";

import useLogin from "../hooks/useLogin";

export default function LoginFormComponent() {

    const {

        register,

        handleSubmit,

        formState: { errors }

    } = useForm<LoginForm>({

        resolver: zodResolver(loginSchema)

    });

    const {

        signIn,

        loading

    } = useLogin();

    const onSubmit = async (
        data: LoginForm
    ) => {

        console.log(await signIn(data));

    };

    return (

        <form onSubmit={handleSubmit(onSubmit)}>

            <Stack spacing={3}>

                <TextField

                    label="Email"

                    {...register("email")}

                    error={!!errors.email}

                    helperText={errors.email?.message}

                />

                <TextField

                    type="password"

                    label="Password"

                    {...register("password")}

                    error={!!errors.password}

                    helperText={errors.password?.message}

                />

                <Button

                    type="submit"

                    variant="contained"

                    disabled={loading}

                >

                    {loading ? "Signing In..." : "Login"}

                </Button>

            </Stack>

        </form>

    );

}