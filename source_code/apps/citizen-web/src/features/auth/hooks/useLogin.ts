import { useState } from "react";
import { login } from "../api/authApi";

export default function useLogin() {

    const [loading, setLoading] = useState(false);

    const signIn = async (data: any) => {

        setLoading(true);

        try {

            return await login(data);

        } finally {

            setLoading(false);

        }

    };

    return {

        signIn,

        loading

    };

}