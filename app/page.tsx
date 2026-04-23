import SignIn from "@/components/sign-in";
import SignOut from "@/components/sign-out";
import { auth } from "@/auth";
import styled from "styled-components";
import { Metadata } from "next";


const StyledDiv = styled.div`
    width: 40%;
    height: 40%;
    display: flex;
    flex-direction: column;
    text-align: center;
    background-color: white;
    color: black;
    margin:0 auto;
    
    h5{
        padding-top: 2%;
        font-weight: bold;
        font-size: calc(2px + 1.8vw);
    }
    @media screen and (max-width: 1100px) {
        width: 50%;
        height: 30%;
        display: flex;
        flex-direction: column;
        text-align: center;
        background-color: white;
        color: black;
        margin:0 auto;
        h5{
            padding-top: 2%;
            font-weight: bold;
            font-size: calc(2px + 2vw);
        }
    }
    @media screen and (max-width: 750px) {
        width: 70%;
        height: 30%;
        display: flex;
        flex-direction: column;
        text-align: center;
        background-color: white;
        color: black;
        margin:0 auto;
        h5{
            padding-top: 2%;
            font-weight: bold;
            font-size: calc(2px + 3vw);
        }
    }
`

const StyledImg = styled.img`
    display: block;
    margin: 2% auto;
    max-width: 40%;
    max-height: 40%;
`;

export const metadata: Metadata = {
    title: "MP-6 | OAuth",
    description: "Implication of OAuth for MP-6",
};

const StyledWrapper = styled.div`
    width: 100%;
    display: flex;
    justify-content: center;
    background-color: white;
    text-align: center;
`;

const StyledContent = styled.div`
    width: 80vw;
    height: 100vh;
    margin: 0 auto;
    padding: 2%;
    background-color: #9F2B68;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;

export default async function Page() {
    const session = await auth();

    return (
        <StyledWrapper>
            <StyledContent>

                {!session?.user ? (
                    <SignIn />
                ) : (
                    <>
                        <StyledDiv>
                            <h5>User Information:</h5>
                            <p>Username: {session.user.name ?? "No name"}</p>
                            <p>Email: {session.user.email ?? "No email"}</p>
                            <p>Image:</p>

                            {session.user.image && (
                                <StyledImg
                                    src={session.user.image}
                                    alt="Profile"
                                />
                            )}
                        </StyledDiv>
                        <SignOut />
                    </>
                )}
            </StyledContent>
        </StyledWrapper>
    );
}