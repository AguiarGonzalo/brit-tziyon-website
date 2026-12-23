import { BookOpen, Mic, HeartHandshake } from 'lucide-react'
import './Torah.css'
import { CONTACT } from '../config'

const BOOKS = ['בראשית', 'שמות', 'ויקרא', 'במדבר']

const Torah = () => {
    return (
        <section className="torah-section">
            <div className="container">
                <div className="section-header">
                    <h2>ספרים והרצאות</h2>
                    <div className="divider"></div>
                </div>

                <div className="torah-grid">
                    <div className="feature-card torah-books">
                        <div className="feature-icon"><BookOpen size={40} strokeWidth={1.5} /></div>
                        <h3>ספרי "עוז מציון"</h3>
                        <p>כתבתי והוצאתי לאור ארבעה ספרי חידושי תורה (לא ליקוטים) בשם "עוז מציון":</p>
                        <ul className="torah-book-list">
                            {BOOKS.map((book) => <li key={book}>{book}</li>)}
                        </ul>
                        <p>אני עובד על הספר החמישי, דברים, בס"ד.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon"><Mic size={40} strokeWidth={1.5} /></div>
                        <h3>הרצאות</h3>
                        <p>אני מרצה בשפה העברית בלבד, בנושאי פרשיות השבוע ומוסר.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon"><HeartHandshake size={40} strokeWidth={1.5} /></div>
                        <h3>תמיכה בלימוד התורה</h3>
                        <p>התמיכה בלימוד נועדה לסייע לי במימון הוצאת כתביי לאור ובפעולותיי בקירוב ובזיכוי הרבים בקרב הציבור – תורה וחסד.</p>
                        <p>לפרטים אפשר לפנות אליי: <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a></p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Torah
