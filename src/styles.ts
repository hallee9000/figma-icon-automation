import styled, { createGlobalStyle, css } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    color: var(--figma-color-text, #333);
    background: var(--figma-color-bg, #fff);
    font: 12px/1.5 Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  }

  a {
    color: var(--figma-color-text-brand, #007be5);
  }

  p {
    margin: 0;
  }

  :focus-visible {
    outline: 2px solid var(--figma-color-border-selected, #0d99ff);
    outline-offset: 2px;
  }
`

export const Main = styled.main`
  padding: 16px 20px 20px;
`

export const Navigation = styled.nav`
  position: sticky;
  z-index: 1;
  top: 0;
  display: flex;
  padding: 0 12px;
  border-bottom: 1px solid var(--figma-color-border, #e5e5e5);
  background: var(--figma-color-bg, #fff);
`

export const NavigationButton = styled.button`
  padding: 8px 10px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--figma-color-text-secondary, #666);
  font: inherit;
  cursor: pointer;

  &[aria-pressed='true'] {
    border-bottom-color: var(--figma-color-border-selected, #0d99ff);
    color: var(--figma-color-text, #333);
    font-weight: 600;
  }

  &:disabled {
    cursor: default;
    opacity: 0.65;
  }
`

export const Form = styled.form`
  display: grid;
  gap: 10px;
`

export const Field = styled.label`
  display: grid;
  gap: 4px;
  font-weight: 500;
`

const fieldStyle = css`
  display: block;
  width: 100%;
  padding: 6px 8px;
  border: 1px solid var(--figma-color-border, #e5e5e5);
  border-radius: 4px;
  color: var(--figma-color-text, #333);
  background: var(--figma-color-bg, #fff);
  font: inherit;
  font-weight: 400;

  &::placeholder {
    color: var(--figma-color-text-secondary, #666);
  }
`

export const Input = styled.input`
  ${fieldStyle}
`

export const TextArea = styled.textarea`
  ${fieldStyle}
  min-height: 58px;
  resize: vertical;
`

export const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;

  input {
    margin: 0;
    accent-color: var(--figma-color-bg-brand, #0d99ff);
  }
`

export const ButtonRow = styled.div`
  display: flex;
  gap: 8px;
`

export const Button = styled.button`
  min-height: 30px;
  padding: 5px 12px;
  border: 1px solid var(--figma-color-border-strong, #aaa);
  border-radius: 6px;
  color: var(--figma-color-text, #333);
  background: var(--figma-color-bg, #fff);
  font: inherit;
  font-weight: 500;
  cursor: pointer;

  &:disabled {
    cursor: default;
    opacity: 0.55;
  }
`

export const PrimaryButton = styled(Button)`
  border-color: transparent;
  color: var(--figma-color-text-onbrand, #fff);
  background: var(--figma-color-bg-brand, #0d99ff);
`

export const Hint = styled.span`
  color: var(--figma-color-text-secondary, #666);
  font-weight: 400;
`

export const ErrorText = styled.p.attrs({ role: 'alert' })`
  color: var(--figma-color-text-danger, #b42318);
  font-weight: 400;
  overflow-wrap: anywhere;
`

export const Success = styled.div.attrs({ role: 'status' })`
  padding: 8px 10px;
  margin-bottom: 10px;
  border: 1px solid var(--figma-color-border-success, #9bd9b6);
  border-radius: 4px;
  color: var(--figma-color-text-success, #18794e);
  background: var(--figma-color-bg-success-tertiary, #e9f8ee);
`
