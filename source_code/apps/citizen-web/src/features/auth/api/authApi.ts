import http from "../../../services/api";

export async function login(data: any) {

    const response = await http.post(
        "/auth/login",
        data
    );

    return response.data;
}

export async function register(data: any) {

    const response = await http.post(
        "/auth/register",
        data
    );

    return response.data;
}