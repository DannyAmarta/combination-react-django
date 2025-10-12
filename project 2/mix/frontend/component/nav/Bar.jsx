import React from "react";
import { GiExitDoor } from "react-icons/gi";
import { AiFillHome, AiFillWechat, AiFillSchedule, AiFillSetting} from "react-icons/ai";
import { RiPaintFill } from "react-icons/ri";

import styled from "styled-components";
import { ButtonContainer } from "../chat/styled/Button";
import { useNavigate } from "react-router";

const Nav = styled.nav`
  display: flex;
  width: 6.75em;
  gap: 20px;
  align-items: center;
  flex-direction: column;
  padding: 6vh 5px;

  & div {
    justify-content: center;
    width: 100%;
  }

  /* mobile bottom bar */
  @media (max-width: 820px) {
    width: 100%;
    height: auto;
    flex-direction: row;
    justify-content: space-around;
    gap: 10px;
    padding: 0.5em;

    position: fixed;
    bottom: 0;
    left: 0;
    background: #fff;
    border-top: 1px solid #ddd;
    z-index: 9999;
  }
`;

export default function Bar() {
  const navigate = useNavigate()
  const handleOut = () =>{
    localStorage.removeItem('email')
    localStorage.removeItem('Bearer')
    navigate('/')
  }
  return(
    <Nav>
      <ButtonContainer>
        <a href="/settings/">
          <AiFillSetting />
        </a>
      </ButtonContainer>

      <ButtonContainer>
        <a href="/home/">
          <AiFillHome />
        </a>
      </ButtonContainer>

      <ButtonContainer>
        <a href="/forum/">
          <AiFillWechat />
        </a>
      </ButtonContainer>
      
      <ButtonContainer>
        <a href="/schedule/">
          <AiFillSchedule />
        </a>
      </ButtonContainer>
      
      <ButtonContainer>
        <a href="/customization/">
          <RiPaintFill />
        </a>
      </ButtonContainer>

      {/* <ButtonContainer>
        <a href="/">
          <GiExitDoor />
        </a>
      </ButtonContainer> */}
      <ButtonContainer onClick={handleOut}>
        < GiExitDoor />
      </ButtonContainer>
    </Nav>
  );
}


