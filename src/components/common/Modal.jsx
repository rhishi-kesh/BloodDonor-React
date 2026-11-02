import { useEffect } from 'react';
import logo from '../../assets/logo.png';
import { Icon } from './Icon.jsx';

export function Modal({ title, onClose, children }) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><section className="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-heading">  <div className="modal-header"><div><img className="modal-brand-logo" src={logo} alt="রক্ত দিন জীবন বাঁচান" /><h2 id="modal-heading">{title}</h2></div><button type="button" className="modal-close" onClick={onClose} aria-label="বন্ধ করুন"><Icon name="close" size={20} /></button></div><div className="modal-content">{children}</div></section></div>
}
