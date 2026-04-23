import { signIn } from "@/auth"
import styled from "styled-components";

const StyledButton = styled.button`
    text-decoration: none;
    color: white;
    font-size: calc(2px + 1.5vw);
    width: 100%;
    padding: 1.5% 2%;
    border: none;
    border-radius: 8px;
    background-color: #736E6E;
    cursor: pointer;
    margin-top: 10%;

    &:hover {
        background-color: #6E6868;
    }

    @media screen and (max-width: 1100px) {
        text-decoration: none;
        color: white;
        font-size: calc(2px + 1.5vw);
        width: 100%;
        padding: 2% 2.5%;
        border: none;
        border-radius: 8px;
        background-color: #736E6E;
        cursor: pointer;
        margin-top: 50%;
        &:hover {
            background-color: #6E6868;
        }
    }
    @media screen and (max-width: 800px) {
        text-decoration: none;
        color: white;
        font-size: calc(2px + 2vw);
        width: 100%;
        padding: 3% 4.5%;
        border: none;
        border-radius: 8px;
        background-color: #736E6E;
        cursor: pointer;
        margin-top: 2%;
        &:hover {
            background-color: #6E6868;
        }
    }
    `;

export default function SignIn() {
    return (
        <form
            action={async () => {
                "use server"
                await signIn("github")
            }}
        >
            <StyledButton type="submit">Sign in with GitHub</StyledButton>
        </form>
    )
}