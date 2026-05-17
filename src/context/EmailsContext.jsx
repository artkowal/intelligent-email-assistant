import { createContext, useContext, useState } from 'react';
import initialEmails from '../data/emails';

const EmailsContext = createContext(null);

export function EmailsProvider({ children }) {
  const [emails, setEmails] = useState(initialEmails);

  const approve = (id) =>
    setEmails(prev => prev.map(e => e.id === id ? { ...e, status: 'approved' } : e));

  const reject = (id) =>
    setEmails(prev => prev.map(e => e.id === id ? { ...e, status: 'rejected' } : e));

  const updateDraft = (id, content) =>
    setEmails(prev => prev.map(e =>
      e.id === id ? { ...e, draft: { ...e.draft, content } } : e
    ));

  return (
    <EmailsContext.Provider value={{ emails, approve, reject, updateDraft }}>
      {children}
    </EmailsContext.Provider>
  );
}

export const useEmails = () => useContext(EmailsContext);