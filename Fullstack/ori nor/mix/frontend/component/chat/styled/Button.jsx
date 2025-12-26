import styled from "styled-components";

export const ButtonContainer = styled.div`
  display: flex;
  flex: 1;
  align-items: center;

  /* desktop defaults */
  & a, button {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1.2em;
    width: 3.9em;
    height: 3.9em;
    border: none;
    border-radius: 1.4em;
    background: ${props =>
      props.active
        ? "var(--blue-active-color)"
        : "var(--secondry-color-dark-palette)"};
    aspect-ratio: 1/1;
    transition: 0.3s ease-in-out all;
    cursor: pointer;
  }

  & svg {
    width: 2em;
    height: 2em;
    fill: ${props => (props.active ? "#fff" : "#737373")};
    transition: 0.3s ease-in-out all;
  }

  /* mobile overrides only */
  @media (max-width: 820px) {
    & a, button {
      width: 2.5em;
      height: 2.5em;
      padding: 0.5em;
    }

    & svg {
      width: 1.5em;
      height: 1.5em;
    }
  }
`;
