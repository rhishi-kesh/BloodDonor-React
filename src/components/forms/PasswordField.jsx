import { useState } from 'react';
import { Icon } from '../common/Icon.jsx';

export function PasswordField({ label, ...inputProps }) {
  const [visible, setVisible] = useState(false)
  return <label>{label}<span className="password-control"><input {...inputProps} type={visible ? 'text' : 'password'} /><button type="button" aria-label={visible ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখান'} onClick={(event) => { event.preventDefault(); setVisible(!visible) }}><Icon name={visible ? 'eyeOff' : 'eye'} size={18} /></button></span></label>
}
