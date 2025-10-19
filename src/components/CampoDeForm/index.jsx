import './capmo-de-form.styles.css';

export function CampoDeForm({ children }) {
  return <fieldset className='campo-form'>{children}</fieldset>;
}