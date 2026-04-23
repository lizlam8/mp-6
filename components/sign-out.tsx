import { signOut } from "@/auth"
import styled from "styled-components";

const StyledForm = styled.form`
    width: 25%;   // control button width here instead of guessing
`;

const StyledButton = styled.button`
    width: 90%;
    align-self: stretch; 
    padding: 3% 4%;
    border-radius: 8px;
    background-color: #736E6E;
    color: white;
    cursor: pointer;
    margin-top: 20%;
    font-size: calc(2px + 1.8vw);

    &:hover {
        background-color: #6E6868;
    }
    @media screen and (max-width: 750px) {
        width: 100%;
        align-self: stretch; 
        padding: 5% 6%;
        border-radius: 8px;
        background-color: #736E6E;
        color: white;
        cursor: pointer;
        margin-top: 20%;
        font-size: calc(2px + 2.2vw);

        &:hover {
            background-color: #6E6868;
        }
    }
`;





export default function SignOut() {
    return (
        <StyledForm
            action={async () => {
                "use server"
                await signOut()
            }}
        >
            <StyledButton type="submit">Sign Out</StyledButton>
        </StyledForm>
    )
}
