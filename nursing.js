// חידון סיעודי - בדיקות מעבדה ומתן חמצן
const nursingData = [
    // ==================== ספירת דם ====================
    {
        question: "מהו הטווח התקין של המוגלובין (Hb) בגברים?",
        options: [
            { text: "14-18 gr/dL", correct: true },
            { text: "12-16 gr/dL", correct: false },
            { text: "11.5-15.5 gr/dL", correct: false },
            { text: "16-20 gr/dL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "ערכי המוגלובין תקינים בגברים הם 14-18 gr/dL. המוגלובין אחראי על נשיאת חמצן בדם."
    },
    {
        question: "מהו הטווח התקין של המוגלובין (Hb) בנשים?",
        options: [
            { text: "12-16 gr/dL", correct: true },
            { text: "14-18 gr/dL", correct: false },
            { text: "9.5-12.5 gr/dL", correct: false },
            { text: "15.5-19.5 gr/dL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "ערכי המוגלובין תקינים בנשים הם 12-16 gr/dL, נמוכים מעט מגברים."
    },
    {
        question: "מהו הטווח התקין של תאי דם אדומים (RBC) בגברים?",
        options: [
            { text: "4.7-6.1 mill/µL", correct: true },
            { text: "4.2-5.4 mill/µL", correct: false },
            { text: "3.5-5.0 mill/µL", correct: false },
            { text: "5.0-7.0 mill/µL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של RBC בגברים הוא 4.7-6.1 מיליון תאים למיקרוליטר."
    },
    {
        question: "מה מציין MCV?",
        options: [
            { text: "נפח ממוצע של תאי דם אדומים", correct: true },
            { text: "ריכוז ההמוגלובין הממוצע בכדורית", correct: false },
            { text: "השונות בגודל תאי הדם האדומים", correct: false },
            { text: "נפח ממוצע של טסיות הדם", correct: false }
        ],
        category: "ספירת דם",
        explanation: "MCV (Mean Corpuscular Volume) מציין את הנפח הממוצע של תאי דם אדומים, נמדד ב-fL (פמטוליטר)."
    },
    {
        question: "מהו הטווח התקין של MCV?",
        options: [
            { text: "80-96 fL", correct: true },
            { text: "60-80 fL", correct: false },
            { text: "96-110 fL", correct: false },
            { text: "70-90 fL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של MCV הוא 80-96 fL. ערך נמוך מעיד על מיקרוציטוזיס, ערך גבוה על מקרוציטוזיס."
    },
    {
        question: "מה מציין MCH?",
        options: [
            { text: "תכולת ההמוגלובין הממוצעת בתא", correct: true },
            { text: "הנפח הממוצע של תאי הדם האדומים", correct: false },
            { text: "ריכוז ההמוגלובין הכולל בדם", correct: false },
            { text: "מידת השונות בגודל הכדוריות", correct: false }
        ],
        category: "ספירת דם",
        explanation: "MCH (Mean Corpuscular Hemoglobin) מציין את תכולת ההמוגלובין הממוצעת בתא. הצבע נקבע על ידי כמות הברזל על הכדורית."
    },
    {
        question: "מהו הטווח התקין של MCH?",
        options: [
            { text: "27-31 pg", correct: true },
            { text: "20-25 pg", correct: false },
            { text: "32-38 pg", correct: false },
            { text: "22.5-26.5 pg", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של MCH הוא 27-31 פיקוגרם לתא."
    },
    {
        question: "מהו הטווח התקין של טסיות (PLT)?",
        options: [
            { text: "130,000-450,000/µL", correct: true },
            { text: "50,000-200,000/µL", correct: false },
            { text: "200,000-500,000/µL", correct: false },
            { text: "100,000-300,000/µL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של טסיות הוא 130,000-450,000 תאים למיקרוליטר."
    },
    {
        question: "מהו הטווח התקין של תאי דם לבנים (WBC)?",
        options: [
            { text: "4,800-10,800/µL", correct: true },
            { text: "2,500-7,500/µL", correct: false },
            { text: "11,000-16,000/µL", correct: false },
            { text: "2,000-6,000/µL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של WBC הוא 4,800-10,800 תאים למיקרוליטר."
    },
    {
        question: "מהו האחוז התקין של נויטרופילים (NET)?",
        options: [
            { text: "48-73%", correct: true },
            { text: "20-40%", correct: false },
            { text: "30-50%", correct: false },
            { text: "75-95%", correct: false }
        ],
        category: "ספירת דם",
        explanation: "האחוז התקין של נויטרופילים הוא 48-73%. הם אחראיים בעיקר על מאבק בזיהומים חיידקיים."
    },
    {
        question: "מהו האחוז התקין של לימפוציטים (LYB)?",
        options: [
            { text: "18-48%", correct: true },
            { text: "5-15%", correct: false },
            { text: "50-70%", correct: false },
            { text: "10-25%", correct: false }
        ],
        category: "ספירת דם",
        explanation: "האחוז התקין של לימפוציטים הוא 18-48%."
    },
    {
        question: "ירידה ב-Hb יכולה להיגרם על ידי:",
        options: [
            { text: "דימום, המוליזה, חסר ברזל או B12", correct: true },
            { text: "התייבשות, פוליציטמיה, היפוקסיה כרונית", correct: false },
            { text: "עישון כבד ושהייה ממושכת בגובה רב", correct: false },
            { text: "מחלת ריאות כרונית ופוליציטמיה ורה", correct: false }
        ],
        category: "ספירת דם",
        explanation: "ירידה בהמוגלובין נגרמת מאנמיה, דימום, המוליזה, או חסר של ברזל/B12/חומצה פולית. התוצאה: ירידה בנשיאת חמצן, עייפות, חולשה, חיוורון, טכיקרדיה וקוצר נשימה."
    },
    {
        question: "עלייה ב-Hb יכולה להיגרם על ידי:",
        options: [
            { text: "התייבשות, פוליציטמיה, עישון", correct: true },
            { text: "דימום חריף, המוליזה, אי ספיקת כליות", correct: false },
            { text: "חסר ברזל, חסר B12 וחומצה פולית", correct: false },
            { text: "כימותרפיה ודיכוי מח עצם", correct: false }
        ],
        category: "ספירת דם",
        explanation: "עלייה בהמוגלובין נגרמת מהתייבשות, מחלת ריאות כרונית, פוליציטמיה, היפוקסיה, עישון או שהייה בגובה. התוצאה: דם סמיך, סיכון לקרישיות."
    },
    {
        question: "מהי הנוסחה לחישוב רמת המטוקרית מרמת ההמוגלובין?",
        options: [
            { text: "רמת המוגלובין × 3 = רמת המטוקרית", correct: true },
            { text: "רמת המוגלובין × 2 = רמת המטוקרית", correct: false },
            { text: "רמת המוגלובין ÷ 3 = רמת המטוקרית", correct: false },
            { text: "רמת המוגלובין + 10 = רמת המטוקרית", correct: false }
        ],
        category: "ספירת דם",
        explanation: "בנורמה, מספר כדוריות הדם האדומות × 3 = רמת ההמוגלובין, ורמת ההמוגלובין × 3 = רמת ההמטוקרית."
    },
    {
        question: "ירידה ב-MCV מעידה על:",
        options: [
            { text: "אנמיה מיקרוציטית", correct: true },
            { text: "אנמיה מקרוציטית", correct: false },
            { text: "אנמיה נורמוציטית", correct: false },
            { text: "אנמיה מגלובלסטית", correct: false }
        ],
        category: "ספירת דם",
        explanation: "MCV נמוך מעיד על אנמיה מיקרוציטית - תאי דם קטנים מהרגיל. גורמים: חסר ברזל, תלסמיה. אם ההפרעה בגודל - חסר ויטמינים כמו חומצה פולית."
    },
    {
        question: "עלייה ב-MCV מעידה על:",
        options: [
            { text: "אנמיה מקרוציטית", correct: true },
            { text: "אנמיה מיקרוציטית", correct: false },
            { text: "אנמיה היפוכרומית", correct: false },
            { text: "תלסמיה מינור", correct: false }
        ],
        category: "ספירת דם",
        explanation: "MCV גבוה מעיד על אנמיה מקרוציטית - תאי דם גדולים מהרגיל. גורמים: חסר B12, חסר חומצה פולית, מחלת כבד, אלכוהוליזם."
    },
    {
        question: "ירידה ב-MCH (תכולת המוגלובין נמוכה) מעידה על:",
        options: [
            { text: "היפוכרומיה עקב חסר ברזל", correct: true },
            { text: "מקרוציטוזיס עקב חסר B12", correct: false },
            { text: "היפרכרומיה עקב חסר חומצה פולית", correct: false },
            { text: "פוליציטמיה עקב היפוקסיה כרונית", correct: false }
        ],
        category: "ספירת דם",
        explanation: "MCH נמוך מעיד על היפוכרומיה - פחות המוגלובין בכל תא, הכדוריות נראות חיוורות. הגורם העיקרי: חסר ברזל. אם חסר צבע - חסר ברזל."
    },
    {
        question: "מה מציין RDW?",
        options: [
            { text: "התפלגות גודל תאי דם אדומים", correct: true },
            { text: "ריכוז ההמוגלובין בתוך הכדורית", correct: false },
            { text: "הנפח הממוצע של טסיות הדם", correct: false },
            { text: "אחוז הרטיקולוציטים מתאי הדם האדומים", correct: false }
        ],
        category: "ספירת דם",
        explanation: "RDW (Red Cell Distribution Width) מציין את מידת השוני בגדלי תאי הדם האדומים. טווח תקין: 9-14.5%."
    },
    {
        question: "עלייה ב-RDW מעידה על:",
        options: [
            { text: "אניסוציטוזיס - שוני בגודל התאים", correct: true },
            { text: "פויקילוציטוזיס - שוני בצורת התאים", correct: false },
            { text: "היפוכרומיה - ירידה בצבע התאים", correct: false },
            { text: "מקרוציטוזיס - תאים גדולים ואחידים", correct: false }
        ],
        category: "ספירת דם",
        explanation: "RDW גבוה מעיד על אניסוציטוזיס - חוסר אחידות בגדלי תאי הדם האדומים. גורמים: חסר ברזל, חסר B12, חסר פולאט, אנמיה מעורבת."
    },
    {
        question: "ירידה בטסיות (PLT) נקראת:",
        options: [
            { text: "טרומבוציטופניה", correct: true },
            { text: "טרומבוציטוזיס", correct: false },
            { text: "לויקופניה", correct: false },
            { text: "נויטרופניה", correct: false }
        ],
        category: "ספירת דם",
        explanation: "טרומבוציטופניה היא ירידה במספר הטסיות, הגורמת לדימום, פטכיות ושטפי דם."
    },
    {
        question: "עלייה בטסיות (PLT) נקראת:",
        options: [
            { text: "טרומבוציטוזיס", correct: true },
            { text: "טרומבוציטופניה", correct: false },
            { text: "לויקוציטוזיס", correct: false },
            { text: "פוליציטמיה", correct: false }
        ],
        category: "ספירת דם",
        explanation: "טרומבוציטוזיס היא עלייה במספר הטסיות, שעלולה לגרום לקרישיות יתר. גורמים: דלקת, זיהום, אחרי דימום, חוסר ברזל."
    },
    {
        question: "מה עלול לגרום לירידה בטסיות (PLT)?",
        options: [
            { text: "כימותרפיה, DIC, היפרספלניזם", correct: true },
            { text: "חסר ברזל, דלקת כרונית, דימום חריף", correct: false },
            { text: "פוליציטמיה ורה ומצב לאחר כריתת טחול", correct: false },
            { text: "זיהום חיידקי, טראומה, ניתוח לאחרונה", correct: false }
        ],
        category: "ספירת דם",
        explanation: "ירידה בטסיות נגרמת מכשל מח עצם, כימותרפיה, זיהומים ויראליים, DIC והיפרספלניזם (פעילות יתר של הטחול)."
    },
    {
        question: "מהו הטווח התקין של MPV (נפח טסיות)?",
        options: [
            { text: "7-11 fL", correct: true },
            { text: "3-5 fL", correct: false },
            { text: "12-18 fL", correct: false },
            { text: "15-25 fL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של MPV הוא 7-11 fL. MPV גבוה מעיד על טסיות גדולות וצעירות."
    },
    {
        question: "עלייה ב-WBC נקראת:",
        options: [
            { text: "לויקוציטוזיס", correct: true },
            { text: "לויקופניה", correct: false },
            { text: "טרומבוציטוזיס", correct: false },
            { text: "לימפופניה", correct: false }
        ],
        category: "ספירת דם",
        explanation: "לויקוציטוזיס היא עלייה בתאי דם לבנים, המעידה על תגובה חיסונית מוגברת, חשד לזיהום או ממאירות."
    },
    {
        question: "ירידה ב-WBC נקראת:",
        options: [
            { text: "לויקופניה", correct: true },
            { text: "לויקוציטוזיס", correct: false },
            { text: "נויטרופיליה", correct: false },
            { text: "טרומבוציטופניה", correct: false }
        ],
        category: "ספירת דם",
        explanation: "לויקופניה היא ירידה בתאי דם לבנים, הגורמת לנטייה לזיהומים. גורמים: זיהומים ויראליים, תרופות, כשל מח עצם, כימותרפיה."
    },
    {
        question: "מה עלול לגרום לעלייה ב-WBC?",
        options: [
            { text: "זיהום, דלקת, סטרואידים, לוקמיה", correct: true },
            { text: "זיהומים ויראליים, כימותרפיה, הקרנות", correct: false },
            { text: "כשל מח עצם ותרופות מדכאות", correct: false },
            { text: "HIV וכשל חיסוני מתקדם", correct: false }
        ],
        category: "ספירת דם",
        explanation: "עלייה ב-WBC נגרמת מזיהום, דלקת, סטרס, סטרואידים או לוקמיה."
    },
    {
        question: "עלייה בנויטרופילים מעידה בעיקר על:",
        options: [
            { text: "זיהום חיידקי או דלקת חריפה", correct: true },
            { text: "זיהום ויראלי או מחלה לימפופרוליפרטיבית", correct: false },
            { text: "תגובה אלרגית או התקף אסתמה", correct: false },
            { text: "זיהום טפילי או תגובה לתרופה", correct: false }
        ],
        category: "ספירת דם",
        explanation: "נויטרופיליה (עלייה בנויטרופילים) מעידה על זיהום חיידקי, דלקת חריפה, סטרס, סטרואידים או עישון."
    },
    {
        question: "עלייה בלימפוציטים מעידה בעיקר על:",
        options: [
            { text: "זיהום ויראלי או CLL", correct: true },
            { text: "זיהום חיידקי חריף או ספסיס", correct: false },
            { text: "תגובה אלרגית או זיהום טפילי", correct: false },
            { text: "טיפול בסטרואידים או סטרס חריף", correct: false }
        ],
        category: "ספירת דם",
        explanation: "לימפוציטוזיס (עלייה בלימפוציטים) מעידה על זיהום ויראלי, CLL או שעלת."
    },
    {
        question: "עלייה באאוזינופילים מעידה בעיקר על:",
        options: [
            { text: "אלרגיה, אסתמה, טפילים", correct: true },
            { text: "זיהום חיידקי חריף, ספסיס", correct: false },
            { text: "זיהום ויראלי, שעלת", correct: false },
            { text: "טיפול בסטרואידים, סטרס חריף", correct: false }
        ],
        category: "ספירת דם",
        explanation: "אאוזינופיליה מעידה על אלרגיה, אסתמה, טפילים, מחלות עור או תגובה לתרופות."
    },
    {
        question: "מהו הטווח התקין של רטיקולוציטים?",
        options: [
            { text: "25,000-75,000/µL", correct: true },
            { text: "5,000-15,000/µL", correct: false },
            { text: "100,000-200,000/µL", correct: false },
            { text: "50,000-150,000/µL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של רטיקולוציטים (תאי דם אדומים צעירים) הוא 25,000-75,000/µL. עלייה מעידה על ייצור מוגבר של תאי דם אדומים."
    },
    {
        question: "אצל אדם מיובש (דהידרציה), מה קורה לרמות ההמוגלובין וההמטוקרית?",
        options: [
            { text: "שתיהן עולות", correct: true },
            { text: "שתיהן יורדות", correct: false },
            { text: "נשארות ללא שינוי", correct: false },
            { text: "ההמוגלובין יורד וההמטוקרית עולה", correct: false }
        ],
        category: "ספירת דם",
        explanation: "אצל אדם מיובש ההמוגלובין וההמטוקרית עולים בגלל ריכוז הדם. אם האדם מדולל (שתה/קיבל הרבה נוזלים) הם יורדים."
    },
    {
        question: "מהו האחוז התקין של מונוציטים (MON)?",
        options: [
            { text: "0-9%", correct: true },
            { text: "10-20%", correct: false },
            { text: "15-30%", correct: false },
            { text: "5-15%", correct: false }
        ],
        category: "ספירת דם",
        explanation: "האחוז התקין של מונוציטים הוא 0-9%. מונוציטוזיס מעידה על זיהומים כרוניים או מחלות דלקתיות."
    },
    {
        question: "מהו האחוז התקין של בזופילים (BASO)?",
        options: [
            { text: "0-2%", correct: true },
            { text: "5-10%", correct: false },
            { text: "4-12%", correct: false },
            { text: "2.5-6%", correct: false }
        ],
        category: "ספירת דם",
        explanation: "האחוז התקין של בזופילים הוא 0-2%. בזופיליה עשויה להעיד על אלרגיה או מחלות מיאלופרוליפרטיביות."
    },
    {
        question: "מהו הטווח התקין של המטוקרית (HCT) בגברים?",
        options: [
            { text: "42-53%", correct: true },
            { text: "37-47%", correct: false },
            { text: "30-40%", correct: false },
            { text: "55-65%", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של המטוקרית בגברים הוא 42-53%. המטוקרית מייצגת את החלק היחסי של תאי דם אדומים מנפח הדם."
    },
    {
        question: "מהו הטווח התקין של MCHC (ריכוז המוגלובין)?",
        options: [
            { text: "32-36 gr/dL", correct: true },
            { text: "27-31 gr/dL", correct: false },
            { text: "20-25 gr/dL", correct: false },
            { text: "36.5-40 gr/dL", correct: false }
        ],
        category: "ספירת דם",
        explanation: "הטווח התקין של MCHC הוא 32-36 gr/dL. ירידה מעידה על היפוכרומיה, בעיקר עקב חסר ברזל."
    },
    {
        question: "מהו האחוז התקין של אאוזינופילים (ESO)?",
        options: [
            { text: "0-5%", correct: true },
            { text: "5-10%", correct: false },
            { text: "10-20%", correct: false },
            { text: "0-2%", correct: false }
        ],
        category: "ספירת דם",
        explanation: "האחוז התקין של אאוזינופילים הוא 0-5%."
    },
    {
        question: "אצל אדם אנמי עם MCV נמוך, מהי ההפרעה הסבירה?",
        options: [
            { text: "חסר ברזל או תלסמיה", correct: true },
            { text: "חסר ויטמין B12 או חומצה פולית", correct: false },
            { text: "מחלת כבד או אלכוהוליזם", correct: false },
            { text: "המוליזה או דימום חריף", correct: false }
        ],
        category: "ספירת דם",
        explanation: "MCV נמוך מעיד על אנמיה מיקרוציטית. הגורמים העיקריים: חסר ברזל ותלסמיה. אם ההפרעה בגודל - חסר ויטמינים."
    },
    {
        question: "אצל אדם אנמי עם MCH נמוך, מהי ההפרעה הסבירה?",
        options: [
            { text: "חסר ברזל", correct: true },
            { text: "חסר ויטמין B12", correct: false },
            { text: "חסר חומצה פולית", correct: false },
            { text: "מחלת כבד כרונית", correct: false }
        ],
        category: "ספירת דם",
        explanation: "MCH נמוך מעיד על היפוכרומיה - פחות המוגלובין בתא, כדוריות אדומות נראות חיוורות. אם חסר צבע - חסר ברזל."
    },
    // ==================== תפקודי קרישה ====================
    {
        question: "מהו הטווח התקין של PT (זמן פרותרומבין)?",
        options: [
            { text: "11-13.5 שניות", correct: true },
            { text: "7.5-9.5 שניות", correct: false },
            { text: "14.5-18.5 שניות", correct: false },
            { text: "25-35 שניות", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "הטווח התקין של PT הוא 11-13.5 שניות. PT מודד את מסלול הקרישה החיצוני."
    },
    {
        question: "PT מודד את:",
        options: [
            { text: "מסלול הקרישה החיצוני", correct: true },
            { text: "מסלול הקרישה הפנימי", correct: false },
            { text: "תפקוד הטסיות והדבקותן", correct: false },
            { text: "רמת הפיברינוגן בדם", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "PT (Prothrombin Time) מודד את מסלול הקרישה החיצוני."
    },
    {
        question: "מהו הטווח התקין של INR באדם בריא?",
        options: [
            { text: "0.8-1.1", correct: true },
            { text: "2.0-3.0", correct: false },
            { text: "1.5-2.5", correct: false },
            { text: "0.5-0.7", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "INR תקין באדם בריא הוא 0.8-1.1. INR מהווה יחס בין PT של המטופל ל-PT של האוכלוסייה."
    },
    {
        question: "מהו טווח ה-INR הרצוי במטופלים הנוטלים קומדין (Warfarin)?",
        options: [
            { text: "2.0-3.0", correct: true },
            { text: "0.8-1.1", correct: false },
            { text: "3.5-4.5", correct: false },
            { text: "1.0-2.0", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "בחולים הנוטלים קומדין (Warfarin), טווח ה-INR הרצוי הוא 2.0-3.0."
    },
    {
        question: "מהו הטווח התקין של aPTT?",
        options: [
            { text: "25-35 שניות", correct: true },
            { text: "11-13.5 שניות", correct: false },
            { text: "40-60 שניות", correct: false },
            { text: "15-20 שניות", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "הטווח התקין של aPTT הוא 25-35 שניות. aPTT מודד את מסלול הקרישה הפנימי."
    },
    {
        question: "aPTT מודד את:",
        options: [
            { text: "מסלול הקרישה הפנימי", correct: true },
            { text: "מסלול הקרישה החיצוני", correct: false },
            { text: "מספר הטסיות בדם", correct: false },
            { text: "תפקוד הטסיות והצטברותן", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "aPTT (Activated Partial Thromboplastin Time) מודד את מסלול הקרישה הפנימי."
    },
    {
        question: "מהו הטווח התקין של פיברינוגן?",
        options: [
            { text: "200-400 mg/dL", correct: true },
            { text: "100-200 mg/dL", correct: false },
            { text: "400-600 mg/dL", correct: false },
            { text: "50-150 mg/dL", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "הטווח התקין של פיברינוגן הוא 200-400 מ\"ג/ד\"ל."
    },
    {
        question: "עלייה ב-PT/INR מעידה על:",
        options: [
            { text: "זמן קרישה ממושך וסיכון לדימום", correct: true },
            { text: "קרישיות יתר וסיכון לתסחיף", correct: false },
            { text: "עלייה בייצור פקטורי הקרישה בכבד", correct: false },
            { text: "טרומבוציטוזיס ותפקוד טסיות מוגבר", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "עלייה ב-PT/INR מעידה על זמן קרישה ממושך וסיכון מוגבר לדימום. גורמים: חסר ויטמין K, מחלת כבד, קומדין, DIC."
    },
    {
        question: "מה גורם לעלייה ב-PT?",
        options: [
            { text: "חסר ויטמין K, מחלת כבד, קומדין", correct: true },
            { text: "המופיליה A, מחלת פון וילברנד, אספירין", correct: false },
            { text: "התייבשות, טרומבוציטוזיס, הריון", correct: false },
            { text: "מתן ויטמין K ועירוי פלזמה טרייה", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "עלייה ב-PT נגרמת מחסר ויטמין K, מחלת כבד, טיפול בקומדין (Warfarin) או DIC."
    },
    {
        question: "INR מהווה:",
        options: [
            { text: "יחס בין PT של המטופל ל-PT התקין", correct: true },
            { text: "יחס בין aPTT של המטופל ל-aPTT התקין", correct: false },
            { text: "מדד לתפקוד הטסיות ולזמן הדימום", correct: false },
            { text: "ריכוז הפיברינוגן ופקטורי הקרישה", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "INR (International Normalized Ratio) מהווה יחס בינלאומי מנורמל בין תוצאת ה-PT של המטופל לעומת ה-PT של האוכלוסייה."
    },
    {
        question: "מה גורם לעלייה ב-aPTT?",
        options: [
            { text: "הפרין, המופיליה, DIC", correct: true },
            { text: "אספירין, קלופידוגרל, טרומבוציטופניה", correct: false },
            { text: "טיפול בסטרואידים, סטרס, הריון", correct: false },
            { text: "דלקת חריפה ועלייה בפקטור VIII", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "עלייה ב-aPTT נגרמת מהפרין, המופיליה, חוסר פקטורי קרישה, DIC או נוגדן לופוס."
    },
    {
        question: "ירידה בפיברינוגן עלולה לגרום ל:",
        options: [
            { text: "נטייה מוגברת לדימום", correct: true },
            { text: "קרישיות מוגברת ותסחיפים חוזרים", correct: false },
            { text: "עלייה בשקיעת הדם ובמדדי דלקת", correct: false },
            { text: "טרומבוציטוזיס ריאקטיבית", correct: false }
        ],
        category: "תפקודי קרישה",
        explanation: "ירידה בפיברינוגן פוגעת ביצירת קריש וגורמת לנטייה לדימום. גורמים: מחלת כבד, DIC, צריכה מוגברת של פקטורי קרישה."
    },
    // ==================== כימיה ====================
    {
        question: "מהו הטווח התקין של גלוקוז (סוכר) בדם?",
        options: [
            { text: "60-110 mg/dL", correct: true },
            { text: "110-160 mg/dL", correct: false },
            { text: "40-80 mg/dL", correct: false },
            { text: "100-180 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של גלוקוז בדם הוא 60-110 mg/dL."
    },
    {
        question: "היפוגליקמיה מתבטאת ב:",
        options: [
            { text: "הזעה, רעד, בלבול, ירידה בהכרה", correct: true },
            { text: "פוליאוריה, צמא מוגבר, נשימת קוסמאול", correct: false },
            { text: "עור יבש וחם, ריח אצטון מהפה", correct: false },
            { text: "ברדיקרדיה, עור יבש ועייפות", correct: false }
        ],
        category: "כימיה",
        explanation: "היפוגליקמיה (סוכר נמוך) מתבטאת בהזעה, רעד, בלבול, פרכוסים וירידה בהכרה. גורמים: עודף אינסולין, צום, אלכוהול, ספסיס."
    },
    {
        question: "היפרגליקמיה מתבטאת ב:",
        options: [
            { text: "פוליאוריה, צמא, DKA/HHS", correct: true },
            { text: "הזעה קרה, רעד, טכיקרדיה ובלבול", correct: false },
            { text: "טטניה, פרסטזיות ועוויתות שרירים", correct: false },
            { text: "בצקות, ירידה במתן שתן ועלייה במשקל", correct: false }
        ],
        category: "כימיה",
        explanation: "היפרגליקמיה (סוכר גבוה) מתבטאת בפוליאוריה, צמא, DKA (חמצת קטוטית סוכרתית) או HHS (מצב היפרגליקמי היפראוסמולרי). גורמים: סוכרת, סטרס, סטרואידים, זיהום."
    },
    {
        question: "מהו הטווח התקין של אוריאה (Urea)?",
        options: [
            { text: "19-45 mg/dL", correct: true },
            { text: "5-15 mg/dL", correct: false },
            { text: "50-80 mg/dL", correct: false },
            { text: "10-30 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של אוריאה הוא 19-45 mg/dL. אוריאה היא תוצר פסולת של פירוק חלבונים."
    },
    {
        question: "אוריאה היא תוצר פסולת של:",
        options: [
            { text: "פירוק חלבונים", correct: true },
            { text: "פירוק שומנים", correct: false },
            { text: "פירוק פחמימות", correct: false },
            { text: "פירוק קריאטין פוספט בשריר", correct: false }
        ],
        category: "כימיה",
        explanation: "אוריאה היא תוצר פסולת של פירוק חלבונים. עלייה באוריאה (אזוטמיה) עשויה להעיד על אי ספיקת כליות, התייבשות, דימום במערכת העיכול או פירוק חלבון מוגבר."
    },
    {
        question: "מהו הטווח התקין של קריאטינין (Creatinine)?",
        options: [
            { text: "0.8-1.2 mg/dL", correct: true },
            { text: "0.3-0.6 mg/dL", correct: false },
            { text: "1.25-2.0 mg/dL", correct: false },
            { text: "2.0-3.5 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של קריאטינין הוא 0.8-1.2 mg/dL. קריאטינין הוא תוצר פסולת של פירוק קריאטין פוספט בשרירים."
    },
    {
        question: "עלייה בקריאטינין מעידה בעיקר על:",
        options: [
            { text: "ירידה בתפקוד כלייתי", correct: true },
            { text: "פגיעה כבדית חריפה", correct: false },
            { text: "תהליך דלקתי מערכתי חריף", correct: false },
            { text: "נזק איסכמי לשריר הלב", correct: false }
        ],
        category: "כימיה",
        explanation: "עלייה בקריאטינין מעידה על ירידה בתפקוד כלייתי. גורמים נוספים: התייבשות, חסימת שתן, תמס שריר (רבדומיוליזיס)."
    },
    {
        question: "מהו הטווח התקין של נתרן (Sodium)?",
        options: [
            { text: "135-145 mmol/L", correct: true },
            { text: "120-130 mmol/L", correct: false },
            { text: "145-155 mmol/L", correct: false },
            { text: "130-140 mmol/L", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של נתרן הוא 135-145 mmol/L."
    },
    {
        question: "היפונתרמיה מתבטאת ב:",
        options: [
            { text: "בלבול, כאב ראש, פרכוסים", correct: true },
            { text: "צמא עז, ריריות יבשות וחום", correct: false },
            { text: "טטניה וסימן שבוסטק חיובי", correct: false },
            { text: "גלי T מחודדים וחולשה", correct: false }
        ],
        category: "כימיה",
        explanation: "היפונתרמיה (נתרן נמוך) מתבטאת בבלבול, כאב ראש, פרכוסים ובצקת מוחית. גורמים: אי ספיקת לב, SIADH, הקאות, שלשולים, עודף מים."
    },
    {
        question: "היפרנתרמיה נגרמת בעיקר מ:",
        options: [
            { text: "התייבשות, סכרת תפלה", correct: true },
            { text: "SIADH ואי ספיקת לב", correct: false },
            { text: "פולידיפסיה פסיכוגנית", correct: false },
            { text: "טיפול במשתנים תיאזידיים", correct: false }
        ],
        category: "כימיה",
        explanation: "היפרנתרמיה (נתרן גבוה) נגרמת מהתייבשות, סכרת תפלה ואיבוד מים. מתבטאת בבלבול, יובש ופגיעה נוירולוגית."
    },
    {
        question: "מהו הטווח התקין של אשלגן (Potassium)?",
        options: [
            { text: "3.5-5.3 mmol/L", correct: true },
            { text: "2.0-3.0 mmol/L", correct: false },
            { text: "5.5-7.0 mmol/L", correct: false },
            { text: "4.0-6.0 mmol/L", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של אשלגן הוא 3.5-5.3 mmol/L."
    },
    {
        question: "היפוקלמיה מתבטאת ב:",
        options: [
            { text: "חולשה, עצירות, הפרעות קצב", correct: true },
            { text: "טטניה, פרסטזיות וסימן טרוסו", correct: false },
            { text: "בלבול, פרכוסים ובצקת מוחית", correct: false },
            { text: "גלי T מחודדים ושלשולים מרובים", correct: false }
        ],
        category: "כימיה",
        explanation: "היפוקלמיה (אשלגן נמוך) מתבטאת בחולשת שרירים, עצירות והפרעות קצב. גורמים: משתנים, הקאות, שלשולים, אינסולין, אלקלוזיס."
    },
    {
        question: "היפרקלמיה מתבטאת ב:",
        options: [
            { text: "הפרעות קצב וחולשת שרירים", correct: true },
            { text: "טטניה, פרסטזיות והארכת QT", correct: false },
            { text: "בצקת מוחית, בלבול ופרכוסים", correct: false },
            { text: "צמא, פוליאוריה ואבנים בכליות", correct: false }
        ],
        category: "כימיה",
        explanation: "היפרקלמיה (אשלגן גבוה) מתבטאת בהפרעות קצב מסכנות חיים וחולשת שרירים. גורמים: אי ספיקת כליות, המוליזה, DKA, חמצת."
    },
    {
        question: "מהו הטווח התקין של סידן (Calcium)?",
        options: [
            { text: "8.5-10.3 mg/dL", correct: true },
            { text: "6.0-8.0 mg/dL", correct: false },
            { text: "10.5-12.5 mg/dL", correct: false },
            { text: "7.0-9.0 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של סידן הוא 8.5-10.3 mg/dL."
    },
    {
        question: "היפוקלצמיה מתבטאת ב:",
        options: [
            { text: "טטניה, פרסטזיות, הארכת QT", correct: true },
            { text: "אבנים בכליות, עצירות ובלבול", correct: false },
            { text: "גלי T מחודדים וחולשה", correct: false },
            { text: "פוליאוריה, צמא ועור יבש", correct: false }
        ],
        category: "כימיה",
        explanation: "היפוקלצמיה (סידן נמוך) מתבטאת בטטניה, פרסטזיות, פרכוסים והארכת QT. גורמים: חוסר ויטמין D, היפופאראתירואידיזם, אי ספיקת כליות."
    },
    {
        question: "היפרקלצמיה מתבטאת ב:",
        options: [
            { text: "אבנים, עצירות, כאבי בטן, בלבול", correct: true },
            { text: "טטניה, פרסטזיות, סימן שבוסטק", correct: false },
            { text: "הארכת QT, עוויתות ופרכוסים", correct: false },
            { text: "בצקות, קוצר נשימה ועלייה במשקל", correct: false }
        ],
        category: "כימיה",
        explanation: "היפרקלצמיה (סידן גבוה) מתבטאת באבנים, עצירות, כאבי בטן, בלבול והפרעות קצב. גורמים: היפרפאראתירואידיזם, ממאירות, עודף ויטמין D."
    },
    {
        question: "מהו הטווח התקין של כולסטרול?",
        options: [
            { text: "110-200 mg/dL", correct: true },
            { text: "150-250 mg/dL", correct: false },
            { text: "200-300 mg/dL", correct: false },
            { text: "80-150 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של כולסטרול הוא 110-200 mg/dL."
    },
    {
        question: "מהי הרמה הרצויה של LDL (כולסטרול רע) בחולה סוכרתי?",
        options: [
            { text: "מתחת ל-100 mg/dL", correct: true },
            { text: "מתחת ל-200 mg/dL", correct: false },
            { text: "מתחת ל-70 mg/dL", correct: false },
            { text: "מתחת ל-150 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "בחולה סוכרתי, רמת LDL הרצויה היא מתחת ל-100 mg/dL. בחולה לב - מתחת ל-70 mg/dL."
    },
    {
        question: "מהי הרמה הרצויה של LDL (כולסטרול רע) בחולה לב?",
        options: [
            { text: "מתחת ל-70 mg/dL", correct: true },
            { text: "מתחת ל-100 mg/dL", correct: false },
            { text: "מתחת ל-200 mg/dL", correct: false },
            { text: "מתחת ל-150 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "בחולה לב, רמת LDL הרצויה היא מתחת ל-70 mg/dL - היעד המחמיר ביותר."
    },
    {
        question: "מהו הערך התקין המינימלי של HDL (כולסטרול טוב) בגברים?",
        options: [
            { text: "מעל 40 mg/dL", correct: true },
            { text: "מעל 50 mg/dL", correct: false },
            { text: "מעל 60 mg/dL", correct: false },
            { text: "מעל 30 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "HDL תקין בגברים הוא מעל 40 mg/dL. HDL מגן יחסית מפני טרשת עורקים."
    },
    {
        question: "מהו הערך התקין המינימלי של HDL (כולסטרול טוב) בנשים?",
        options: [
            { text: "מעל 50 mg/dL", correct: true },
            { text: "מעל 40 mg/dL", correct: false },
            { text: "מעל 60 mg/dL", correct: false },
            { text: "מעל 30 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "HDL תקין בנשים הוא מעל 50 mg/dL - גבוה יותר מגברים."
    },
    {
        question: "מהו הטווח התקין של HbA1c?",
        options: [
            { text: "4.0-5.6%", correct: true },
            { text: "6.0-8.0%", correct: false },
            { text: "3.0-4.5%", correct: false },
            { text: "5.5-7.0%", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של HbA1c (המוגלובין מסוכרר) הוא 4.0-5.6%."
    },
    {
        question: "HbA1c מייצג:",
        options: [
            { text: "ממוצע סוכר ב-3 חודשים", correct: true },
            { text: "ממוצע סוכר בשבועיים האחרונים", correct: false },
            { text: "רמת הסוכר בצום בבוקר הבדיקה", correct: false },
            { text: "ממוצע סוכר בשנה האחרונה", correct: false }
        ],
        category: "כימיה",
        explanation: "HbA1c (המוגלובין מסוכרר) מייצג ממוצע רמות סוכר ב-3 חודשים האחרונים."
    },
    {
        question: "מהו הטווח התקין של אלבומין?",
        options: [
            { text: "3.5-4.5 g/dL", correct: true },
            { text: "2.0-3.0 g/dL", correct: false },
            { text: "5.0-6.5 g/dL", correct: false },
            { text: "1.5-3.0 g/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של אלבומין הוא 3.5-4.5 g/dL. ירידה גורמת לירידת לחץ אונקוטי, בצקות ומיימת."
    },
    {
        question: "ירידה באלבומין מתבטאת ב:",
        options: [
            { text: "בצקות ומיימת מירידת לחץ אונקוטי", correct: true },
            { text: "יתר לחץ דם מעלייה בלחץ האונקוטי", correct: false },
            { text: "פוליציטמיה עקב ריכוז הדם", correct: false },
            { text: "צהבת וגרד עקב עלייה בבילירובין", correct: false }
        ],
        category: "כימיה",
        explanation: "ירידה באלבומין גורמת לירידה בלחץ האונקוטי ובצקות ומיימת. גורמים: מחלת כבד, תת תזונה, אובדן כלייתי/מעי."
    },
    {
        question: "מהו הטווח התקין של CRP?",
        options: [
            { text: "0.3-1 mg/dL", correct: true },
            { text: "1.5-3.5 mg/dL", correct: false },
            { text: "5-10 mg/dL", correct: false },
            { text: "2.0-5.0 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של CRP (חלבון המגיב ל-C) הוא 0.3-1 mg/dL. CRP הוא מדד דלקתי."
    },
    {
        question: "עלייה ב-CRP מעידה על:",
        options: [
            { text: "תהליך דלקתי, זיהום או טראומה", correct: true },
            { text: "אנמיה מחוסר ברזל", correct: false },
            { text: "חסר ויטמינים ותת תזונה", correct: false },
            { text: "היפותירואידיזם ועלייה בכולסטרול", correct: false }
        ],
        category: "כימיה",
        explanation: "עלייה ב-CRP מעידה על מדד דלקתי מוגבר. גורמים: דלקת, זיהום, טראומה, מחלה אוטואימונית."
    },
    {
        question: "מהו הטווח התקין של AST ו-ALT?",
        options: [
            { text: "0-35 U/L", correct: true },
            { text: "0-100 U/L", correct: false },
            { text: "50-150 U/L", correct: false },
            { text: "10-70 U/L", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של AST (GOT) ו-ALT (GPT) הוא 0-35 U/L. אלו אנזימי כבד."
    },
    {
        question: "עלייה ב-ALT מעידה בעיקר על:",
        options: [
            { text: "פגיעה בתאי הכבד", correct: true },
            { text: "פגיעה באבוביות הכליה", correct: false },
            { text: "פגיעה בשריר הלב", correct: false },
            { text: "חסימה בדרכי המרה", correct: false }
        ],
        category: "כימיה",
        explanation: "עלייה ב-ALT (GPT) מעידה על פגיעה הפטוצלולרית - פגיעה בתאי הכבד. גורמים: הפטיטיס, כבד שומני."
    },
    {
        question: "מהו הטווח התקין של ברזל (Iron) בדם?",
        options: [
            { text: "50-175 mg/dL", correct: true },
            { text: "10-40 mg/dL", correct: false },
            { text: "200-400 mg/dL", correct: false },
            { text: "30-100 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של ברזל בדם הוא 50-175 mg/dL."
    },
    {
        question: "חוסר ברזל גורם ל:",
        options: [
            { text: "אנמיה מיקרוציטית היפוכרומית", correct: true },
            { text: "אנמיה מגלובלסטית מקרוציטית", correct: false },
            { text: "אנמיה נורמוציטית נורמוכרומית", correct: false },
            { text: "פוליציטמיה עם עליית המטוקריט", correct: false }
        ],
        category: "כימיה",
        explanation: "חוסר ברזל גורם לאנמיה מיקרוציטית (תאים קטנים) והיפוכרומית (תאים חיוורים), המתבטאת בעייפות וחולשה."
    },
    {
        question: "מהו הטווח התקין של ויטמין B12?",
        options: [
            { text: "400-900 pg/ml", correct: true },
            { text: "100-300 pg/ml", correct: false },
            { text: "1000-2000 pg/ml", correct: false },
            { text: "50-200 pg/ml", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של ויטמין B12 הוא 400-900 pg/ml."
    },
    {
        question: "חוסר ויטמין B12 גורם ל:",
        options: [
            { text: "אנמיה מקרוציטית ונוירופתיה", correct: true },
            { text: "אנמיה מיקרוציטית היפוכרומית", correct: false },
            { text: "אנמיה המוליטית וצהבת", correct: false },
            { text: "טרומבוציטופניה ונטייה לדימומים", correct: false }
        ],
        category: "כימיה",
        explanation: "חוסר ויטמין B12 גורם לאנמיה מקרוציטית (תאים גדולים) ונוירופתיה (פגיעה עצבית). גורמים: תת ספיגה, אנמיה פרניציוזה, מחלת מעי."
    },
    {
        question: "מהו הטווח התקין של Ferritin?",
        options: [
            { text: "40-160 ng/mL", correct: true },
            { text: "10-30 ng/mL", correct: false },
            { text: "500-1000 ng/mL", correct: false },
            { text: "5-20 ng/mL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של Ferritin הוא כ-40-160 ng/mL (טווח הייחוס משתנה בין מעבדות ובין גברים לנשים). ערכים נמוכים מ-15-30 ng/mL מעידים על חסר ברזל. Ferritin מייצג את מאגרי הברזל בגוף ומשמש גם כמדד לדלקת."
    },
    {
        question: "Ferritin מייצג:",
        options: [
            { text: "מאגרי ברזל בגוף", correct: true },
            { text: "רמת ברזל חופשי בדם", correct: false },
            { text: "יכולת ספיגת ברזל", correct: false },
            { text: "הובלת ברזל בפלזמה", correct: false }
        ],
        category: "כימיה",
        explanation: "Ferritin מייצג את מאגרי הברזל בגוף. ירידה תומכת באנמיה מחוסר ברזל. עלייה עשויה להעיד על דלקת, מחלת כבד או עודף ברזל."
    },
    {
        question: "מהו הטווח התקין של טריגליצרידים?",
        options: [
            { text: "0-150 mg/dL", correct: true },
            { text: "100-250 mg/dL", correct: false },
            { text: "200-350 mg/dL", correct: false },
            { text: "50-200 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של טריגליצרידים הוא 0-150 mg/dL."
    },
    {
        question: "רמות טריגליצרידים גבוהות מאוד עלולות לגרום ל:",
        options: [
            { text: "פנקראטיטיס חריפה", correct: true },
            { text: "כולציסטיטיס חריפה", correct: false },
            { text: "אנמיה מיקרוציטית קשה", correct: false },
            { text: "אבני חומצה אורית בכליות", correct: false }
        ],
        category: "כימיה",
        explanation: "רמות טריגליצרידים גבוהות מאוד מעידות על סיכון קרדיווסקולרי ועלולות לגרום לפנקראטיטיס."
    },
    {
        question: "אזוטמיה היא:",
        options: [
            { text: "הצטברות אוריאה וקריאטינין בדם", correct: true },
            { text: "הצטברות חומצה אורית במפרקים ובכליות", correct: false },
            { text: "ירידה ברמת האלבומין והחלבון בדם", correct: false },
            { text: "הפרשה מוגברת של חלבון בשתן", correct: false }
        ],
        category: "כימיה",
        explanation: "אזוטמיה היא הצטברות תוצרי פסולת חנקניים (כמו אוריאה וקריאטינין) בדם, בדרך כלל עקב אי ספיקת כליות."
    },
    {
        question: "קריאטינין היא תוצר פסולת של:",
        options: [
            { text: "פירוק קריאטין פוספט בשרירים", correct: true },
            { text: "פירוק חלבונים ויצירת אמוניה בכבד", correct: false },
            { text: "פירוק פורינים בגרעיני תאי הגוף", correct: false },
            { text: "פירוק המוגלובין בתאי הטחול", correct: false }
        ],
        category: "כימיה",
        explanation: "קריאטינין היא תוצר פסולת של פירוק קריאטין פוספט בשרירים."
    },
    {
        question: "אלקלין פוספטאז (ALP) גבוה עשוי להעיד על:",
        options: [
            { text: "חסימת מרה או מחלות עצם", correct: true },
            { text: "אוטם שריר הלב או נזק לשריר", correct: false },
            { text: "פגיעה בלבלב או בבלוטות הרוק", correct: false },
            { text: "אי ספיקת כליות או התייבשות", correct: false }
        ],
        category: "כימיה",
        explanation: "ALP גבוה מעיד על כולסטזיס (חסימת מרה) או פעילות עצם מוגברת. טווח תקין: 20-125 U/L. עלייה גם בגדילה ובהריון."
    },
    {
        question: "LDH הוא:",
        options: [
            { text: "אנזים לא ספציפי לנזק תאי", correct: true },
            { text: "אנזים ספציפי לנזק בשריר הלב", correct: false },
            { text: "הורמון המווסת את קצב חילוף החומרים", correct: false },
            { text: "אנזים ספציפי לחסימת דרכי המרה", correct: false }
        ],
        category: "כימיה",
        explanation: "LDH הוא אנזים לא ספציפי המעיד על נזק תאי. טווח תקין: 280-450 U/L. עלייה בפירוק תאים, המוליזה, איסכמיה, ממאירות."
    },
    {
        question: "מהו הטווח התקין של חומצה אורית (Uric Acid)?",
        options: [
            { text: "2.5-7.5 mg/dL", correct: true },
            { text: "0.5-2.0 mg/dL", correct: false },
            { text: "8.0-12.0 mg/dL", correct: false },
            { text: "1.0-4.0 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של חומצה אורית הוא 2.5-7.5 mg/dL. חומצה אורית היא תוצר פירוק סופי של פורינים."
    },
    {
        question: "עלייה בחומצה אורית עלולה לגרום ל:",
        options: [
            { text: "גאוט ואבני חומצה אורית", correct: true },
            { text: "דלקת מפרקים שגרונית ואנמיה", correct: false },
            { text: "אבני כולסטרול בכיס המרה", correct: false },
            { text: "אוסטאופורוזיס ושברים", correct: false }
        ],
        category: "כימיה",
        explanation: "עלייה בחומצה אורית גורמת לשקיעת קריסטלים, אבני חומצת שתן וגאוט (שיגדון - דלקת מפרקים). גורמים: גאוט, פירוק תאים, כימותרפיה, מחלת כליה."
    },
    {
        question: "מהו הטווח התקין של חומצה פולית (Folic Acid)?",
        options: [
            { text: "3.0-17.0 ng/ml", correct: true },
            { text: "0.5-2.0 ng/ml", correct: false },
            { text: "20-50 ng/ml", correct: false },
            { text: "1.0-5.0 ng/ml", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של חומצה פולית הוא 3.0-17.0 ng/ml. חסר חומצה פולית גורם לאנמיה מקרוציטית."
    },
    {
        question: "מהו הטווח התקין של זרחן (Phosphor)?",
        options: [
            { text: "2.5-4.5 mg/dL", correct: true },
            { text: "1-2 mg/dL", correct: false },
            { text: "6-8 mg/dL", correct: false },
            { text: "8-10 mg/dL", correct: false }
        ],
        category: "כימיה",
        explanation: "הטווח התקין של זרחן במבוגרים הוא 2.5-4.5 mg/dL (8-10 mg/dL הוא הטווח של סידן). עלייה בזרחן גורמת לשקיעת סידן-פוספט ופגיעה ברקמות."
    },
    // ==================== בלוטת התריס ====================
    {
        question: "מהו הטווח התקין של TSH?",
        options: [
            { text: "0.5-5.5 mcu/ml", correct: true },
            { text: "0.1-0.3 mcu/ml", correct: false },
            { text: "6.0-10.0 mcu/ml", correct: false },
            { text: "10-20 mcu/ml", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "הטווח התקין של TSH הוא 0.5-5.5 mcu/ml."
    },
    {
        question: "עלייה ב-TSH מעידה על:",
        options: [
            { text: "תת פעילות של בלוטת התריס", correct: true },
            { text: "פעילות יתר של בלוטת התריס", correct: false },
            { text: "פעילות יתר של יותרת התריס", correct: false },
            { text: "אי ספיקה של יותרת המוח", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "עלייה ב-TSH מעידה על היפותירואידיזם - תת פעילות בלוטת התריס. ההיפופיזה מייצרת יותר TSH כדי לגרות את הבלוטה לעבוד."
    },
    {
        question: "ירידה ב-TSH מעידה על:",
        options: [
            { text: "פעילות יתר של בלוטת התריס", correct: true },
            { text: "תת פעילות של בלוטת התריס", correct: false },
            { text: "תת פעילות של בלוטות יותרת התריס", correct: false },
            { text: "תנגודת היקפית להורמוני התריס", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "ירידה ב-TSH מעידה על היפרתירואידיזם - פעילות יתר של בלוטת התריס, או בעיה מרכזית בהיפופיזה."
    },
    {
        question: "מהו הטווח התקין של T3?",
        options: [
            { text: "3.5-6.5 pmol/L", correct: true },
            { text: "1.0-2.5 pmol/L", correct: false },
            { text: "8.0-12.0 pmol/L", correct: false },
            { text: "0.5-3.0 pmol/L", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "הטווח התקין של T3 הוא 3.5-6.5 pmol/L."
    },
    {
        question: "מהו הטווח התקין של T4?",
        options: [
            { text: "4.5-12.5 µg/dL", correct: true },
            { text: "1.0-3.0 µg/dL", correct: false },
            { text: "15.0-25.0 µg/dL", correct: false },
            { text: "3.0-6.0 µg/dL", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "הטווח התקין של T4 הוא 4.5-12.5 µg/dL."
    },
    {
        question: "עלייה ב-PTH גורמת ל:",
        options: [
            { text: "היפרקלצמיה ופגיעה בעצמות", correct: true },
            { text: "היפוקלצמיה וטטניה", correct: false },
            { text: "היפרפוספטמיה ועלייה בצפיפות העצם", correct: false },
            { text: "היפוקלמיה והפרעות בקצב הלב", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "PTH (פאראתירואיד הורמון) מעלה את רמת הסידן בדם. עלייה ב-PTH גורמת להיפרקלצמיה, פגיעה בעצמות ואבנים."
    },
    {
        question: "מהו הטווח התקין של PTH?",
        options: [
            { text: "85-150 pg/ml", correct: true },
            { text: "10-50 pg/ml", correct: false },
            { text: "200-400 pg/ml", correct: false },
            { text: "50-100 pg/ml", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "הטווח התקין של PTH הוא 85-150 pg/ml. ירידה ב-PTH גורמת להיפוקלצמיה וטטניה."
    },
    {
        question: "היפרתירואידיזם (פעילות יתר של בלוטת התריס) מתבטא ב:",
        options: [
            { text: "ירידה במשקל ודופק מהיר", correct: true },
            { text: "עלייה במשקל ודופק איטי", correct: false },
            { text: "עייפות, אי סבילות לקור ועצירות", correct: false },
            { text: "בצקות, עור יבש וירידה בתיאבון", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "היפרתירואידיזם מתבטא במטבוליזם מוגבר, ירידה במשקל ודופק מהיר. T3 ו-T4 גבוהים, TSH נמוך."
    },
    {
        question: "היפותירואידיזם (תת פעילות של בלוטת התריס) מתבטא ב:",
        options: [
            { text: "עייפות, עלייה במשקל ותחושת קור", correct: true },
            { text: "ירידה במשקל, דופק מהיר ורעד בידיים", correct: false },
            { text: "אי סבילות לחום והזעה מוגברת", correct: false },
            { text: "פוליאוריה, צמא מוגבר ותיאבון מוגבר", correct: false }
        ],
        category: "בלוטת התריס",
        explanation: "היפותירואידיזם מתבטא בעייפות, עלייה במשקל, תחושת קור ומטבוליזם נמוך. T3 ו-T4 נמוכים, TSH גבוה."
    },
    // ==================== גזים בדם ====================
    {
        question: "מהו הטווח התקין של pH בדם?",
        options: [
            { text: "7.35-7.45", correct: true },
            { text: "7.20-7.30", correct: false },
            { text: "7.45-7.55", correct: false },
            { text: "7.10-7.35", correct: false }
        ],
        category: "גזים בדם",
        explanation: "הטווח התקין של pH בדם הוא 7.35-7.45."
    },
    {
        question: "מהו הטווח התקין של PaCO2?",
        options: [
            { text: "35-45 mmHg", correct: true },
            { text: "20-30 mmHg", correct: false },
            { text: "50-60 mmHg", correct: false },
            { text: "25-35 mmHg", correct: false }
        ],
        category: "גזים בדם",
        explanation: "הטווח התקין של PaCO2 הוא 35-45 mmHg."
    },
    {
        question: "מהו הטווח התקין של PaO2?",
        options: [
            { text: "80-100 mmHg", correct: true },
            { text: "60-80 mmHg", correct: false },
            { text: "100-120 mmHg", correct: false },
            { text: "40-60 mmHg", correct: false }
        ],
        category: "גזים בדם",
        explanation: "הטווח התקין של PaO2 הוא 80-100 mmHg."
    },
    {
        question: "מהו הטווח התקין של HCO3 (ביקרבונט)?",
        options: [
            { text: "22-26 mEq/L", correct: true },
            { text: "15-20 mEq/L", correct: false },
            { text: "28-34 mEq/L", correct: false },
            { text: "18-22 mEq/L", correct: false }
        ],
        category: "גזים בדם",
        explanation: "הטווח התקין של HCO3 (ביקרבונט) הוא 22-26 mEq/L."
    },
    {
        question: "מהו הטווח התקין של O2 Saturation?",
        options: [
            { text: "95-100%", correct: true },
            { text: "85-95%", correct: false },
            { text: "90-98%", correct: false },
            { text: "80-95%", correct: false }
        ],
        category: "גזים בדם",
        explanation: "הטווח התקין של O2 Saturation הוא 95-100%."
    },
    {
        question: "עלייה ב-PaCO2 מעידה על:",
        options: [
            { text: "חמצת נשימתית (Respiratory Acidosis)", correct: true },
            { text: "בססת נשימתית (Respiratory Alkalosis)", correct: false },
            { text: "חמצת מטבולית (Metabolic Acidosis)", correct: false },
            { text: "בססת מטבולית (Metabolic Alkalosis)", correct: false }
        ],
        category: "גזים בדם",
        explanation: "עלייה ב-PaCO2 (היפרקפניה) מעידה על חמצת נשימתית. גורמים: היפוונטילציה, COPD, דיכוי נשימתי."
    },
    {
        question: "ירידה ב-PaCO2 מעידה על:",
        options: [
            { text: "בססת נשימתית (Respiratory Alkalosis)", correct: true },
            { text: "חמצת נשימתית (Respiratory Acidosis)", correct: false },
            { text: "חמצת מטבולית (Metabolic Acidosis)", correct: false },
            { text: "בססת מטבולית (Metabolic Alkalosis)", correct: false }
        ],
        category: "גזים בדם",
        explanation: "ירידה ב-PaCO2 (היפוקפניה) מעידה על בססת נשימתית. הגורם: היפרוונטילציה."
    },
    {
        question: "ירידה ב-HCO3 מעידה על:",
        options: [
            { text: "חמצת מטבולית (Metabolic Acidosis)", correct: true },
            { text: "בססת מטבולית (Metabolic Alkalosis)", correct: false },
            { text: "חמצת נשימתית (Respiratory Acidosis)", correct: false },
            { text: "בססת נשימתית (Respiratory Alkalosis)", correct: false }
        ],
        category: "גזים בדם",
        explanation: "ירידה ב-HCO3 מעידה על חמצת מטבולית עקב ירידה בבופר הבסיסי. גורמים: שלשולים, אי ספיקת כליה."
    },
    {
        question: "עלייה ב-HCO3 מעידה על:",
        options: [
            { text: "בססת מטבולית (Metabolic Alkalosis)", correct: true },
            { text: "חמצת מטבולית (Metabolic Acidosis)", correct: false },
            { text: "חמצת נשימתית (Respiratory Acidosis)", correct: false },
            { text: "בססת נשימתית (Respiratory Alkalosis)", correct: false }
        ],
        category: "גזים בדם",
        explanation: "עלייה ב-HCO3 מעידה על בססת מטבולית. גורמים: הקאות, בססת מטבולית, פיצוי נשימתי כרוני."
    },
    {
        question: "pH מתחת ל-7.35 מעיד על:",
        options: [
            { text: "חמצת (Acidosis)", correct: true },
            { text: "בססת (Alkalosis)", correct: false },
            { text: "בססת מפוצה חלקית", correct: false },
            { text: "pH בטווח התקין", correct: false }
        ],
        category: "גזים בדם",
        explanation: "pH מתחת ל-7.35 מעיד על חמצת. חמצת מתבטאת בדיכוי תפקוד מערכות, נשימה עמוקה ועייפות."
    },
    {
        question: "pH מעל 7.45 מעיד על:",
        options: [
            { text: "בססת (Alkalosis)", correct: true },
            { text: "חמצת (Acidosis)", correct: false },
            { text: "חמצת מפוצה חלקית", correct: false },
            { text: "pH בטווח התקין", correct: false }
        ],
        category: "גזים בדם",
        explanation: "pH מעל 7.45 מעיד על בססת (בסיסיות). מתבטאת בנימול, טטניה והפרעות קצב."
    },
    {
        question: "מהו הטווח התקין של BE (עודף בסיס)?",
        options: [
            { text: "-2 עד +2 mEq", correct: true },
            { text: "+5 עד +10 mEq", correct: false },
            { text: "-5 עד -3 mEq", correct: false },
            { text: "+3 עד +6 mEq", correct: false }
        ],
        category: "גזים בדם",
        explanation: "הטווח התקין של BE הוא -2 עד +2 mEq. BE שלילי מעיד על חמצת מטבולית, BE חיובי על בססת מטבולית."
    },
    {
        question: "חולה עם pH 7.30, PaCO2 55, HCO3 24 - מהו האבחון?",
        options: [
            { text: "חמצת נשימתית (Respiratory Acidosis)", correct: true },
            { text: "בססת נשימתית (Respiratory Alkalosis)", correct: false },
            { text: "חמצת מטבולית (Metabolic Acidosis)", correct: false },
            { text: "בססת מטבולית (Metabolic Alkalosis)", correct: false }
        ],
        category: "גזים בדם",
        explanation: "pH נמוך (חמצת), PaCO2 גבוה (הגורם הנשימתי), HCO3 תקין = חמצת נשימתית. הבעיה היא באוורור - CO2 מצטבר."
    },
    {
        question: "חולה עם pH 7.50, PaCO2 30, HCO3 24 - מהו האבחון?",
        options: [
            { text: "בססת נשימתית (Respiratory Alkalosis)", correct: true },
            { text: "חמצת נשימתית (Respiratory Acidosis)", correct: false },
            { text: "חמצת מטבולית (Metabolic Acidosis)", correct: false },
            { text: "בססת מטבולית (Metabolic Alkalosis)", correct: false }
        ],
        category: "גזים בדם",
        explanation: "pH גבוה (בססת), PaCO2 נמוך (היפרוונטילציה), HCO3 תקין = בססת נשימתית."
    },
    {
        question: "חולה עם pH 7.28, PaCO2 40, HCO3 16 - מהו האבחון?",
        options: [
            { text: "חמצת מטבולית (Metabolic Acidosis)", correct: true },
            { text: "בססת מטבולית (Metabolic Alkalosis)", correct: false },
            { text: "חמצת נשימתית (Respiratory Acidosis)", correct: false },
            { text: "בססת נשימתית (Respiratory Alkalosis)", correct: false }
        ],
        category: "גזים בדם",
        explanation: "pH נמוך (חמצת), PaCO2 תקין, HCO3 נמוך (הגורם המטבולי) = חמצת מטבולית."
    },
    {
        question: "חולה עם pH 7.50, PaCO2 40, HCO3 30 - מהו האבחון?",
        options: [
            { text: "בססת מטבולית (Metabolic Alkalosis)", correct: true },
            { text: "חמצת מטבולית (Metabolic Acidosis)", correct: false },
            { text: "חמצת נשימתית (Respiratory Acidosis)", correct: false },
            { text: "בססת נשימתית (Respiratory Alkalosis)", correct: false }
        ],
        category: "גזים בדם",
        explanation: "pH גבוה (בססת), PaCO2 תקין, HCO3 גבוה (הגורם המטבולי) = בססת מטבולית."
    },
    // ==================== מצוקה נשימתית ====================
    {
        question: "מהו קצב הנשימה התקין אצל מבוגר בריא במנוחה?",
        options: [
            { text: "16-20 נשימות לדקה", correct: true },
            { text: "12-14 נשימות לדקה", correct: false },
            { text: "22-28 נשימות לדקה", correct: false },
            { text: "8-12 נשימות לדקה", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "קצב הנשימה התקין אצל מבוגר בריא במנוחה הוא 16-20 נשימות לדקה."
    },
    {
        question: "מהי נשימה חיצונית?",
        options: [
            { text: "שחלוף גזים בין הנאדיות לנימי הריאה", correct: true },
            { text: "שחלוף גזים בין הדם לתאי הרקמות", correct: false },
            { text: "הובלת חמצן בדם כשהוא קשור להמוגלובין", correct: false },
            { text: "ניצול חמצן במיטוכונדריה לייצור אנרגיה", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "נשימה חיצונית היא שחלוף הגזים בריאות בין הנימים לנאדיות (Alveoli)."
    },
    {
        question: "מהי נשימה פנימית?",
        options: [
            { text: "שחלוף גזים בין הדם לתאי הגוף", correct: true },
            { text: "שחלוף גזים בין הנאדיות לנימי הריאה", correct: false },
            { text: "הובלת חמצן בדם הקשור להמוגלובין", correct: false },
            { text: "תנועת אוויר בדרכי הנשימה העליונות", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "נשימה פנימית היא שחלוף הגזים בין תאי הדם האדומים לבין תאי הגוף."
    },
    {
        question: "איזה גורם מהבאים גורם לעלייה בקצב הנשימה?",
        options: [
            { text: "חום גוף מוגבר", correct: true },
            { text: "שינה עמוקה בלילה", correct: false },
            { text: "מנוחה ממושכת במיטה", correct: false },
            { text: "נטילת אופיאטים", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "חום גוף מוגבר, כאב חריף, התרגשות, היפוקסיה וחמצת - כולם גורמים לעלייה בקצב הנשימה."
    },
    {
        question: "שינה גורמת ל:",
        options: [
            { text: "הורדת קצב הנשימה", correct: true },
            { text: "העלאת קצב הנשימה והדופק", correct: false },
            { text: "נשימות שטחיות ומהירות", correct: false },
            { text: "נשימות עמוקות ומהירות", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "שינה גורמת להורדת קצב הנשימה."
    },
    {
        question: "טכיפנאה מוגדרת כ:",
        options: [
            { text: "מספר נשימות מעל 24 לדקה", correct: true },
            { text: "מספר נשימות בין 12 ל-20 לדקה", correct: false },
            { text: "מספר נשימות מתחת ל-12 לדקה", correct: false },
            { text: "מספר נשימות מעל 18 לדקה", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "לפי חומר הקורס, טכיפנאה היא מספר נשימות מעל 24 לדקה (בחלק מהמקורות הסף הוא 20). 12-20 נשימות לדקה הוא הטווח התקין, והיא סימן אובייקטיבי למצוקה נשימתית."
    },
    {
        question: "מה מהבאים הוא סימן אובייקטיבי למצוקה נשימתית?",
        options: [
            { text: "כחלון פריפרי או מרכזי", correct: true },
            { text: "תחושת מחנק ואי נוחות בחזה", correct: false },
            { text: "סחרחורת ותחושת חולשה בגפיים", correct: false },
            { text: "חרדה ותחושת אי שקט", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "סימנים אובייקטיביים למצוקה נשימתית: טכיפנאה, טכיקרדיה, כחלון, עור קר, שימוש בשרירי עזר."
    },
    {
        question: "מה מהבאים הוא סימן סובייקטיבי למצוקה נשימתית?",
        options: [
            { text: "תחושת מחנק", correct: true },
            { text: "טכיפנאה מעל 24", correct: false },
            { text: "כחלון בשפתיים", correct: false },
            { text: "שימוש בשרירי עזר", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "סימנים סובייקטיביים למצוקה נשימתית: תחושת מחנק, סחרחורת, אי שקט, חולשה, חרדה."
    },
    {
        question: "ערך PaO2 המעיד על מצוקה נשימתית:",
        options: [
            { text: "מתחת ל-60 mmHg", correct: true },
            { text: "מתחת ל-80 mmHg", correct: false },
            { text: "מתחת ל-100 mmHg", correct: false },
            { text: "מתחת ל-40 mmHg", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "PaO2 מתחת ל-60 mmHg מעיד על מצוקה נשימתית בממצאי גזים בדם."
    },
    {
        question: "ערך O2 Saturation המעיד על מצוקה נשימתית:",
        options: [
            { text: "מתחת ל-93-94%", correct: true },
            { text: "מתחת ל-97-98%", correct: false },
            { text: "מתחת ל-85%", correct: false },
            { text: "מתחת ל-75%", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "O2 Saturation מתחת ל-93-94% מעיד על מצוקה נשימתית."
    },
    {
        question: "Pulse Oximetry מודד:",
        options: [
            { text: "אחוז ריווי החמצן בהמוגלובין (SaO2)", correct: true },
            { text: "לחץ חלקי של חמצן בדם העורקי (PaO2)", correct: false },
            { text: "ריכוז חמצן באוויר הנשאף (FiO2)", correct: false },
            { text: "לחץ חלקי של CO2 בדם העורקי (PaCO2)", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "Pulse Oximetry הוא מכשיר אלקטרוני המוצמד לאצבע או תנוך אוזן ומודד את אחוז הריווי של כדוריות הדם האדומות (%SaO2). נורמה: 95-100%."
    },
    {
        question: "SaO2 של 97% שווה ל-PaO2 של:",
        options: [
            { text: "97 mmHg", correct: true },
            { text: "80 mmHg", correct: false },
            { text: "60 mmHg", correct: false },
            { text: "100 mmHg", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "SaO2 של 97% מקביל ל-PaO2 של 97 mmHg."
    },
    {
        question: "SaO2 של 90% שווה ל-PaO2 של:",
        options: [
            { text: "60 mmHg", correct: true },
            { text: "80 mmHg", correct: false },
            { text: "45 mmHg", correct: false },
            { text: "97 mmHg", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "SaO2 של 90% מקביל ל-PaO2 של 60 mmHg - סף מצוקה נשימתית."
    },
    {
        question: "SaO2 של 80% שווה ל-PaO2 של:",
        options: [
            { text: "45 mmHg", correct: true },
            { text: "60 mmHg", correct: false },
            { text: "80 mmHg", correct: false },
            { text: "30 mmHg", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "SaO2 של 80% מקביל ל-PaO2 של 45 mmHg - מצב חמור."
    },
    {
        question: "שימוש בשרירי עזר בנשימה כולל:",
        options: [
            { text: "כנפות האף, שרירי הצוואר ובין הצלעות", correct: true },
            { text: "שרירי הגפיים העליונות והתחתונות", correct: false },
            { text: "שרירי הלסת, הלשון והחך הרך", correct: false },
            { text: "שרירי הגב התחתון והאגן", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "שימוש בשרירי עזר (כנפות האף, שרירי הצוואר, שרירים בין צלעיים) הוא סימן אובייקטיבי למצוקה נשימתית."
    },
    {
        question: "מה מהבאים אינו גורם למצוקה נשימתית?",
        options: [
            { text: "שינה", correct: true },
            { text: "מחסור בחמצן", correct: false },
            { text: "דיכוי מרכז הנשימה", correct: false },
            { text: "בצקת ריאות", correct: false }
        ],
        category: "מצוקה נשימתית",
        explanation: "שינה גורמת להורדת קצב הנשימה אך אינה גורמת למצוקה נשימתית. הגורמים למצוקה: מחסור בחמצן, ירידה באוורור, פגיעה בפרפוזיה, פגיעה במעבר חמצן לרקמות, פגיעה בנשימה הפנימית."
    },
    // ==================== אמצעי מתן חמצן ====================
    {
        question: "משקפי חמצן (Nasal Cannula) מספקים ריכוז חמצן של:",
        options: [
            { text: "24-44%", correct: true },
            { text: "40-60%", correct: false },
            { text: "60-80%", correct: false },
            { text: "90-100%", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "משקפי חמצן מספקים ריכוז חמצן של 24-44% בזרימה של 1-6 ליטר/דקה."
    },
    {
        question: "זרימת החמצן במשקפי חמצן היא:",
        options: [
            { text: "1-6 ליטר/דקה", correct: true },
            { text: "5-10 ליטר/דקה", correct: false },
            { text: "8-15 ליטר/דקה", correct: false },
            { text: "10-15 ליטר/דקה", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "משקפי חמצן עובדים בזרימה של 1-6 ליטר/דקה. כל ליטר מעלה את ריכוז החמצן ב-4%."
    },
    {
        question: "כל ליטר חמצן במשקפיים מעלה את ריכוז החמצן ב:",
        options: [
            { text: "4%", correct: true },
            { text: "2%", correct: false },
            { text: "6%", correct: false },
            { text: "10%", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "כל ליטר/דקה במשקפי חמצן מעלה את ריכוז אוויר החדר (21%) ב-4%. לכן 1 ל'/דקה = 24%, 2 ל'/דקה = 28% וכו'."
    },
    {
        question: "זרימה של 2 ליטר/דקה במשקפי חמצן מספקת ריכוז של:",
        options: [
            { text: "28%", correct: true },
            { text: "24%", correct: false },
            { text: "32%", correct: false },
            { text: "36%", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "2 ליטר/דקה = 20% (ריכוז באוויר חדר) + 8% (2×4%) = 28%."
    },
    {
        question: "זרימה של 4 ליטר/דקה במשקפי חמצן מספקת ריכוז של:",
        options: [
            { text: "36%", correct: true },
            { text: "28%", correct: false },
            { text: "40%", correct: false },
            { text: "44%", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "4 ליטר/דקה = 20% + 16% (4×4%) = 36%."
    },
    {
        question: "זרימה של 6 ליטר/דקה במשקפי חמצן מספקת ריכוז של:",
        options: [
            { text: "44%", correct: true },
            { text: "36%", correct: false },
            { text: "48%", correct: false },
            { text: "52%", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "6 ליטר/דקה = 20% + 24% (6×4%) = 44%. זהו הריכוז המקסימלי במשקפיים."
    },
    {
        question: "מסכה פשוטה (Simple Mask) מספקת ריכוז חמצן של:",
        options: [
            { text: "40-60%", correct: true },
            { text: "24-44%", correct: false },
            { text: "60-80%", correct: false },
            { text: "90-100%", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "מסכה פשוטה מספקת ריכוז חמצן של 40-60% למשך זמן מוגבל או בזמן חירום."
    },
    {
        question: "מהו הזרימה המינימלית הדרושה במסכה פשוטה?",
        options: [
            { text: "5 ליטר/דקה", correct: true },
            { text: "2 ליטר/דקה", correct: false },
            { text: "8 ליטר/דקה", correct: false },
            { text: "10 ליטר/דקה", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "דרוש מינימום של 5 ליטר/דקה במסכה פשוטה כדי לרוקן את המסכה מפחמן דו-חמצני שננשף."
    },
    {
        question: "מדוע דרוש מינימום של 5 ליטר/דקה במסכה פשוטה?",
        options: [
            { text: "כדי לפנות מהמסכה CO2 שננשף", correct: true },
            { text: "כדי להבטיח ריכוז חמצן מעל 80%", correct: false },
            { text: "כדי למנוע התייבשות של הרירית", correct: false },
            { text: "כדי למנוע קריסה של שקית ההעשרה", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "מינימום 5 ליטר/דקה נדרש כדי לרוקן את המסכה מ-CO2 שננשף אל תוכה."
    },
    {
        question: "מסכת Non-Rebreather מספקת ריכוז חמצן של:",
        options: [
            { text: "90-100%", correct: true },
            { text: "40-60%", correct: false },
            { text: "60-80%", correct: false },
            { text: "24-44%", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "מסכת Non-Rebreather מספקת ריכוז חמצן של 90-100% בזרימה של 5-15 ליטר/דקה."
    },
    {
        question: "מסכת Non-Rebreather מתאימה ל:",
        options: [
            { text: "מטופל מתדרדר לפני אינטובציה", correct: true },
            { text: "מטופל יציב הזקוק לריכוז חמצן נמוך", correct: false },
            { text: "מטופל COPD הזקוק לריכוז מדויק", correct: false },
            { text: "מטופל לאחר ניתוח שגרתי בהתאוששות", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "מסכת Non-Rebreather מתאימה למטופלים במצב מתדרדר העומדים בפני אינטובציה, כיוון שהיא מספקת את הריכוז הגבוה ביותר."
    },
    {
        question: "מה מבדיל מסכת Non-Rebreather ממסכה פשוטה?",
        options: [
            { text: "שקית העשרה ושסתומים חד-כיווניים", correct: true },
            { text: "צינור ונטורי עם פתחי כניסת אוויר", correct: false },
            { text: "מחבר לטרכיאוסטומי עם מכל לחות", correct: false },
            { text: "מסכה גדולה יותר המכסה את כל הפנים", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "מסכת Non-Rebreather כוללת שקית העשרה עם שסתומים חד-כיווניים שמאפשרים כניסת חמצן טהור ומונעים כניסת אוויר שננשף לשקית."
    },
    {
        question: "מסכת ונטורי (Venturi) מתאימה במיוחד ל:",
        options: [
            { text: "מטופלי COPD עם אגירת CO2", correct: true },
            { text: "מטופלים מתדרדרים לפני אינטובציה", correct: false },
            { text: "מטופלים בהתאוששות לאחר ניתוח", correct: false },
            { text: "ילדים עם קוצר נשימה קל", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "מסכת ונטורי מתאימה במיוחד למטופלי COPD בזכות דיוק הריכוז. היא מבטיחה הזרמת חמצן בכמות מדויקת ומחושבת."
    },
    {
        question: "היתרון העיקרי של מסכת ונטורי הוא:",
        options: [
            { text: "ריכוז חמצן מדויק ומחושב", correct: true },
            { text: "ריכוז חמצן גבוה מ-90%", correct: false },
            { text: "נוחות ויכולת לאכול ולדבר", correct: false },
            { text: "לחות מוגברת לדרכי האוויר", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "מסכת ונטורי כוללת צינור רחב עם פתחים קטנים המאפשרים כניסת אוויר חדר בכמות פרופורציונלית ידועה ומחושבת, ובכך מבטיחים ריכוז מדויק."
    },
    {
        question: "משקפי חמצן ומסכה פשוטה הם אמצעי:",
        options: [
            { text: "זרימה נמוכה (Low Flow Systems)", correct: true },
            { text: "זרימה גבוהה (High Flow Systems)", correct: false },
            { text: "לחץ חיובי רציף (CPAP)", correct: false },
            { text: "הנשמה לא פולשנית (NIV)", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "משקפי חמצן, מסכה פשוטה ומסכות העשרה הם אמצעי זרימה נמוכה (Low Flow Systems)."
    },
    {
        question: "מסכת ונטורי וחיבור T הם אמצעי:",
        options: [
            { text: "זרימה גבוהה (High Flow Systems)", correct: true },
            { text: "זרימה נמוכה (Low Flow Systems)", correct: false },
            { text: "לחץ חיובי רציף בדרכי האוויר (CPAP)", correct: false },
            { text: "הנשמה לא פולשנית בלחץ חיובי (NIV)", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "מסכת ונטורי (Venturi) וחיבור T (T-Piece) הם אמצעי זרימה גבוהה (High Flow Systems)."
    },
    {
        question: "חיבור T (T-Piece) מתחבר ישירות אל:",
        options: [
            { text: "טובוס או טרכיאוסטומי", correct: true },
            { text: "קנולה אפית במקום המשקפיים", correct: false },
            { text: "מסכת פנים פשוטה עם רצועה", correct: false },
            { text: "שקית העשרה של מסכת NRB", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "חיבור T (T-Piece) הוא צינור גמיש רחב המתחבר ישירות אל פתח אוויר מלאכותי כגון טרכיאוסטומי או טובוס."
    },
    {
        question: "חיבור T דורש זרימה מינימלית של:",
        options: [
            { text: "10 ליטר/דקה", correct: true },
            { text: "5 ליטר/דקה", correct: false },
            { text: "2 ליטר/דקה", correct: false },
            { text: "15 ליטר/דקה", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "חיבור T דורש זרימה מינימלית של 10 ליטר/דקה ומחייב שימוש בבקבוק מים לתוספת לחות."
    },
    {
        question: "ריכוז החמצן באוויר החדר הוא:",
        options: [
            { text: "21%", correct: true },
            { text: "30%", correct: false },
            { text: "16%", correct: false },
            { text: "24%", correct: false }
        ],
        category: "אמצעי מתן חמצן",
        explanation: "ריכוז החמצן באוויר החדר הוא כ-21% (20-21%)."
    },
    // ==================== עקרונות מתן חמצן ====================
    {
        question: "בקבוק החמצן צבוע באופן אוניברסלי:",
        options: [
            { text: "ירוק בגופו ולבן בראשו", correct: true },
            { text: "לבן בגופו וירוק בראשו", correct: false },
            { text: "כחול בגופו ואפור בראשו", correct: false },
            { text: "אדום בגופו ואפור בראשו", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "בקבוק החמצן עשוי ממתכת ובאופן אוניברסלי צבוע ירוק בגופו ולבן בראשו."
    },
    {
        question: "בקבוק הלחות משמש ל:",
        options: [
            { text: "מניעת התייבשות הרירית", correct: true },
            { text: "העלאת ריכוז החמצן הנשאף", correct: false },
            { text: "הפחתת לחץ הזרימה מהבקבוק", correct: false },
            { text: "סינון חלקיקים מזרם החמצן", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "תוספת לחות חשובה בעת מתן חמצן כדי למנוע התייבשות הרירית."
    },
    {
        question: "כל כמה זמן יש להחליף את המים בבקבוק הלחות?",
        options: [
            { text: "פעם ביממה", correct: true },
            { text: "כל 12 שעות", correct: false },
            { text: "כל 48 שעות", correct: false },
            { text: "כל 72 שעות", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "יש לדאוג להחלפת המים בבקבוק הלחות כל 24 שעות, כיוון שהמים עלולים להוות מאגר של פתוגנים."
    },
    {
        question: "כל כמה זמן יש להחליף את מערכת מתן החמצן כולה?",
        options: [
            { text: "כל 72 שעות", correct: true },
            { text: "כל 24 שעות", correct: false },
            { text: "בכל החלפת משמרת", correct: false },
            { text: "פעם בשבועיים", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "יש להחליף את מערכת מתן החמצן כולה כל 72 שעות למניעת התפתחות זיהומים."
    },
    {
        question: "אחת מסכנות מתן חמצן היא:",
        options: [
            { text: "הרעלת חמצן", correct: true },
            { text: "אלקלוזיס מטבולית", correct: false },
            { text: "היפרקלצמיה חריפה", correct: false },
            { text: "היפוקלמיה", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "סכנות מתן חמצן: התלקחות, היפו-ונטילציה (Oxygen Induced Hypoventilation) והרעלת חמצן (Oxygen Toxicity)."
    },
    {
        question: "Oxygen Induced Hypoventilation היא:",
        options: [
            { text: "ירידה באוורור כתוצאה ממתן חמצן", correct: true },
            { text: "האצת קצב הנשימה בתגובה לחמצן", correct: false },
            { text: "הרעלת חמצן ברקמת הריאה", correct: false },
            { text: "התכווצות סימפונות מחמצן יבש", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "Oxygen Induced Hypoventilation היא ירידה באוורור כתוצאה ממתן חמצן, סכנה משמעותית במיוחד אצל מטופלי COPD."
    },
    {
        question: "לפני התחלת מתן חמצן, האחות חייבת:",
        options: [
            { text: "לבדוק קיום הוראת רופא כתובה וחתומה", correct: true },
            { text: "להתחיל מתן חמצן ולעדכן רופא בסוף המשמרת", correct: false },
            { text: "להסתפק בהוראה טלפונית ללא תיעוד", correct: false },
            { text: "לקבוע את ריכוז החמצן לפי הסטורציה", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "לפני מתן חמצן, האחות בודקת קיום הוראת רופא כתובה, ברורה וחתומה."
    },
    {
        question: "בעת התחלת מתן חמצן, מהו הסדר הנכון?",
        options: [
            { text: "פותחים ברז חמצן ואז מרכיבים את האמצעי על המטופל", correct: true },
            { text: "מרכיבים את האמצעי על המטופל ואז פותחים ברז חמצן", correct: false },
            { text: "פותחים ברז ומרכיבים את האמצעי בו-זמנית", correct: false },
            { text: "מחברים את האמצעי למטופל ורק אז מכוונים זרימה", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "הסדר הנכון: פותחים את ברז החמצן ולאחר מכן מרכיבים את אמצעי מתן החמצן על פני המטופל."
    },
    {
        question: "הפסקת מתן חמצן מותנית ב:",
        options: [
            { text: "הוראה רפואית כתובה וחתומה", correct: true },
            { text: "החלטת האחות לפי שיפור בסטורציה", correct: false },
            { text: "בקשת המטופל ותיעוד ברשומה", correct: false },
            { text: "שיפור במדדים במשך שעה ברציפות", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "הפסקת מתן חמצן מותנית בקבלת הוראה רפואית כתובה וחתומה. לאחר ההפסקה, האחות מתעדת ועורכת אמדן חוזר."
    },
    {
        question: "מטופל עם מסכה שרוצה לאכול - מה הפתרון?",
        options: [
            { text: "להחליף למשקפי חמצן בזמן הארוחה", correct: true },
            { text: "להסיר את החמצן עד לסיום הארוחה", correct: false },
            { text: "לדחות את הארוחה עד הפסקת הטיפול בחמצן", correct: false },
            { text: "להזין דרך זונדה עד הפסקת המסכה", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "ניתן להחליף למשקפיים בזמן ארוחות ולהחליף חזרה. יש להתאים את הזרימה והריכוז במשקפיים לאלו הנדרשים במסכה."
    },
    {
        question: "המטרה הטיפולית במתן חמצן היא:",
        options: [
            { text: "הריכוז הנמוך ביותר היעיל טיפולית", correct: true },
            { text: "הריכוז הגבוה ביותר שהמטופל מסוגל לסבול", correct: false },
            { text: "ריכוז קבוע של 100% עד לייצוב המטופל", correct: false },
            { text: "ריכוז שמשיג סטורציה של 100% בכל מטופל", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "המטרה הטיפולית היא לתת את הריכוז הנמוך ביותר הדרוש להשגת יעילות טיפולית, ללא הופעת תופעות לוואי."
    },
    {
        question: "הוראה תקנית למתן חמצן חייבת לכלול:",
        options: [
            { text: "תאריך, שעה, אמצעי, כמות/ריכוז וחתימת רופא", correct: true },
            { text: "אמצעי מתן, כמות/ריכוז וחתימת האחות המבצעת", correct: false },
            { text: "שעה, כמות, אבחנה ויעד סטורציה ללא חתימה", correct: false },
            { text: "תאריך, ריכוז, משך הטיפול וחתימת אח אחראי", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "הוראה תקנית למתן חמצן כוללת: תאריך, שעה, אמצעי מתן, כמות (ליטר/דקה) או ריכוז (%), חתימה וחותמת רופא."
    },
    {
        question: "האמדן הנשימתי בעת מתן חמצן כולל:",
        options: [
            { text: "מספר/עומק/קצב נשימות, צבע, הרגשת המטופל, מעבדה", correct: true },
            { text: "סטורציה, דופק וחום, ללא הערכת דפוס נשימה", correct: false },
            { text: "מספר נשימות וצבע עור, ללא דיווח המטופל", correct: false },
            { text: "גזים בדם ורנטגן חזה, ללא בדיקה גופנית", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "האמדן הנשימתי כולל: מספר, עומק וקצב נשימות; מראה וצבע המטופל; דיווח על הרגשתו; מדדי מעבדה (גזים, Pulse Oximetry)."
    },
    {
        question: "מה מהבאים הוא תפקיד האחות במהלך מתן חמצן?",
        options: [
            { text: "מניעת נקודות לחץ מהציוד", correct: true },
            { text: "קביעת ריכוז החמצן לפי שיקול דעתה", correct: false },
            { text: "הפסקת החמצן כשהסטורציה מעל 95%", correct: false },
            { text: "שינוי סוג האמצעי ללא הוראת רופא", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "תפקידי האחות: מניעת נקודות לחץ, מניעת רטיבות/גירוי, מניעת הפרשות במסכה, החלפת מים ומערכת, סיוע בפעילויות יומיומיות."
    },
    {
        question: "האם מותר למטופל המקבל חמצן דרך משקפיים לדבר?",
        options: [
            { text: "כן, דיבור אינו פוגע בחמצון", correct: true },
            { text: "לא, דיבור מוריד את ריכוז החמצן הנשאף", correct: false },
            { text: "רק במשפטים קצרים, למניעת ירידה בסטורציה", correct: false },
            { text: "רק אם הסטורציה יציבה מעל 98%", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "מותר למטופל לדבר באופן רגיל מבלי שהדבר ישפיע על מידת החמצון, גם כאשר מקבל חמצן דרך משקפיים."
    },
    {
        question: "האם מותר להשתמש באותו בקבוק לחות לשני מטופלים?",
        options: [
            { text: "לא, יש להקצות בקבוק נפרד לכל מטופל", correct: true },
            { text: "כן, אם מחליפים את המים בין המטופלים", correct: false },
            { text: "כן, אם מחטאים את הבקבוק בין השימושים", correct: false },
            { text: "כן, אם המטופלים שוהים באותו חדר", correct: false }
        ],
        category: "עקרונות מתן חמצן",
        explanation: "אין להשתמש באותו בקבוק לחות לשני מטופלים, כיוון שהמים עלולים להוות מאגר של פתוגנים."
    },
    // ==================== אי-ספיקת כליות ====================
    {
        question: "מהם שלושת הסיווגים של אי-ספיקת כליה חריפה (AKI) לפי מיקום הפגיעה?",
        options: [
            { text: "טרום-כלייתי, תוך-כלייתי, בתר-כלייתי", correct: true },
            { text: "גלומרולרי, טובולרי, אינטרסטיציאלי", correct: false },
            { text: "אוליגורי, לא-אוליגורי, פוליאורי", correct: false },
            { text: "חריף, תת-חריף, כרוני-מחריף", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "AKI מסווג ל-Pre-renal (ירידה בזרימת דם לכליה), Intra-renal (נזק לרקמת הכליה עצמה), ו-Post-renal (חסימה ביציאת השתן)."
    },
    {
        question: "מהי הסיבה העיקרית לאי-ספיקת כליה חריפה טרום-כלייתית (Pre-renal)?",
        options: [
            { text: "ירידה בזרימת הדם לכליה", correct: true },
            { text: "נזק ישיר לטובולי הכליה מתרופות", correct: false },
            { text: "חסימה ביציאת השתן מאבנים", correct: false },
            { text: "דלקת חיסונית בגלומרולי הכליה", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "ב-Pre-renal AKI הכליה עצמה תקינה אך 'מורעבת' מדם. הסיבות: התייבשות, דימום, הלם, אי-ספיקת לב."
    },
    {
        question: "מהי אורמיה?",
        options: [
            { text: "הצטברות פסולת חנקנית בדם עקב כשל כלייתי", correct: true },
            { text: "עודף חומצה אורית בדם עקב כשל כלייתי כרוני", correct: false },
            { text: "הצטברות אמוניה בדם עקב כשל כבדי", correct: false },
            { text: "איבוד חלבון מוגבר בשתן עקב נזק גלומרולרי", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "אורמיה היא הצטברות פסולת חנקנית (אוריאה↑, קריאטינין↑). תסמינים: בחילה, הקאות, עייפות, בלבול, גרד, נשימת קוסמאול, ובמצב מתקדם — פריקרדיטיס."
    },
    {
        question: "כליות קטנות באולטרסאונד מרמזות על:",
        options: [
            { text: "תהליך כרוני (CKD)", correct: true },
            { text: "תהליך חריף (AKI)", correct: false },
            { text: "חסימה בדרכי השתן (הידרונפרוזיס)", correct: false },
            { text: "כליה פוליציסטית (PKD)", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "כליות קטנות באולטרסאונד מרמזות על תהליך כרוני. כליות בגודל תקין עם פגיעה פתאומית מרמזות על תהליך חריף."
    },
    {
        question: "מדוע מופיעה אנמיה באי-ספיקת כליה כרונית (CKD)?",
        options: [
            { text: "ירידה בייצור EPO בכליה", correct: true },
            { text: "הרס מוגבר של כדוריות אדומות בטחול", correct: false },
            { text: "חוסר ויטמין B12 עקב הגבלה תזונתית", correct: false },
            { text: "איבוד ברזל מוגבר בשתן", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "הכליה מייצרת EPO (אריתרופויאטין) המגרה ייצור כדוריות דם אדומות. כשהכליה נכשלת, ייצור ה-EPO יורד וגורם לאנמיה."
    },
    {
        question: "מהו הסיבוך העצמי הנובע מאי-ספיקת כליה כרונית?",
        options: [
            { text: "מחלת עצם כלייתית", correct: true },
            { text: "אוסטאוארתריטיס ניוונית", correct: false },
            { text: "פיברומיאלגיה כרונית", correct: false },
            { text: "אוסטאומיאליטיס", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "הפרעת מאזן סידן-זרחן-PTH-ויטמין D גורמת להיחלשות העצם — מחלת עצם כלייתית (Renal Osteodystrophy)."
    },
    {
        question: "מהו טריק הזיכרון AEIOU לאינדיקציות לדיאליזה דחופה?",
        options: [
            { text: "חמצת, אלקטרוליטים, הרעלה, עומס נוזלים, אורמיה", correct: true },
            { text: "אנמיה, בצקת, זיהום, אוליגוריה, אורמיה", correct: false },
            { text: "אשלגן, בצקת, אינסולין, אוריאה, עצירות", correct: false },
            { text: "חמצת, בצקת, זיהום, אוריאה, עייפות", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "AEIOU: Acidosis (חמצת חמורה), Electrolytes (היפרקלמיה מסכנת חיים), Intoxication (הרעלה), Overload (עומס נוזלים/בצקת ריאות), Uremia (תסמיני אורמיה חמורים)."
    },
    {
        question: "מהי היפרפוספטמיה ומדוע היא מופיעה באי-ספיקת כליה כרונית?",
        options: [
            { text: "זרחן גבוה — הפרשה כלייתית ירודה, ירידת סידן ועליית PTH", correct: true },
            { text: "זרחן נמוך — איבוד כלייתי מוגבר, עליית סידן ודיכוי PTH", correct: false },
            { text: "זרחן גבוה — עודף ויטמין D פעיל, עליית סידן ודיכוי PTH", correct: false },
            { text: "זרחן גבוה — הפרשת PTH מהכליה, ועליית סידן בדם", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "באי-ספיקת כליה כרונית הכליה לא מפרישה זרחן ולא מפעילה ויטמין D. הזרחן הגבוה 'קושר' סידן ומוריד אותו → מגרה הפרשת PTH → פראתירואידיזם שניוני."
    },
    {
        question: "מהי עמידות למשתנים (Diuretic Resistance)?",
        options: [
            { text: "כשל משתנים בהפניית נוזלים עקב פגיעה כלייתית קשה", correct: true },
            { text: "תגובה אלרגית למשתנים ממשפחת הסולפונאמידים", correct: false },
            { text: "שתן מרובה מדי בתגובה למינון נמוך של משתנים", correct: false },
            { text: "היפוקלמיה חמורה המופיעה תחת טיפול במשתני לולאה", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "כשהכליה פגועה קשות, משתני לולאה (Furosemide) ותיאזידים אינם מצליחים להפנות נוזלים. עמידות זו, יחד עם בצקת ריאות, מחזקת את ההתוויה לדיאליזה."
    },
    // ==================== סוכרת וסיבוכים חריפים ====================
    {
        question: "מהי חמצת קטוטית סוכרתית (DKA)?",
        options: [
            { text: "חוסר אינסולין → פירוק שומן → קטונים → חמצת מטבולית", correct: true },
            { text: "עודף אינסולין → פירוק גליקוגן → קטונים → חמצת", correct: false },
            { text: "חוסר אינסולין → פירוק חלבון → לקטט → חמצת נשימתית", correct: false },
            { text: "עודף גלוקגון → אגירת שומן → אמוניה → בססת מטבולית", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "DKA הוא סיבוך חריף בעיקר בסוכרת Type 1. חוסר אינסולין → הגוף לא יכול להכניס גלוקוז לתאים → 'רעב' תאי → פירוק שומן → ייצור קטונים → חמצת מטבולית."
    },
    {
        question: "מהו סימן הנשימה האופייני ל-DKA?",
        options: [
            { text: "נשימת קוסמאול — עמוקה ומהירה", correct: true },
            { text: "נשימת צ'יין-סטוקס — מחזורית עם הפסקות", correct: false },
            { text: "נשימת ביוט — לא סדירה עם דום נשימה", correct: false },
            { text: "נשימה שטחית ואיטית — דיכוי נשימתי", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "נשימת קוסמאול היא נשימה עמוקה ומהירה — פיצוי נשימתי לחמצת מטבולית חמורה. הגוף 'נושף' CO₂ כדי להעלות pH."
    },
    {
        question: "מהם ממצאי המעבדה האופייניים ב-DKA?",
        options: [
            { text: "היפרגליקמיה, קטונים, pH נמוך, HCO₃ נמוך", correct: true },
            { text: "היפרגליקמיה, קטונים, pH גבוה, HCO₃ גבוה", correct: false },
            { text: "היפוגליקמיה, קטונים, pH נמוך, HCO₃ גבוה", correct: false },
            { text: "היפרגליקמיה, ללא קטונים, pH תקין, אוסמולריות גבוהה", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "ב-DKA: היפרגליקמיה (סוכר גבוה), קטונים בדם/שתן, חמצת מטבולית (pH נמוך, HCO₃ נמוך, BE שלילי). אשלגן תקין/גבוה בתחילה אך יצנח עם מתן אינסולין."
    },
    {
        question: "מהו השלב הראשון בטיפול ב-DKA?",
        options: [
            { text: "מתן נוזלים IV (NaCl 0.9%)", correct: true },
            { text: "אינסולין IV — להורדת הסוכר מיד", correct: false },
            { text: "ביקרבונט IV — לתיקון החמצת", correct: false },
            { text: "השלמת אשלגן IV לפני כל טיפול אחר", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "סדר הטיפול ב-DKA: 1) נוזלים תחילה (ייצוב נפח ולחץ דם), 2) אינסולין IV, 3) השלמת אשלגן (KCl), 4) הוספת גלוקוז כשהסוכר יורד ל-250 mg/dL, 5) ביקרבונט רק בחמצת קיצונית."
    },
    {
        question: "מדוע חשוב לנטר אשלגן בטיפול ב-DKA?",
        options: [
            { text: "האינסולין מכניס אשלגן לתאים → היפוקלמיה", correct: true },
            { text: "האינסולין מוציא אשלגן מהתאים → היפרקלמיה", correct: false },
            { text: "החמצת מכניסה אשלגן אל תוך התאים → היפוקלמיה", correct: false },
            { text: "הקטונים קושרים אשלגן בשתן → היפרקלמיה", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "ב-DKA האשלגן בתחילה תקין/גבוה (החמצת מוציאה K מהתאים), אך מאגרי הגוף מרוקנים. עם מתן אינסולין — האשלגן נכנס לתאים ויצנח. 'שים לב לאשלגן' ו'נוזלים לפני אינסולין' הם המסרים המרכזיים."
    },
    {
        question: "כשהסוכר יורד ל-~250 mg/dL בטיפול ב-DKA, מה עושים?",
        options: [
            { text: "מוסיפים גלוקוז וממשיכים אינסולין", correct: true },
            { text: "מפסיקים אינסולין וממשיכים בנוזלים IV", correct: false },
            { text: "מעלים את קצב האינסולין לפינוי קטונים", correct: false },
            { text: "מתחילים ביקרבונט וממשיכים אינסולין", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "לא מפסיקים אינסולין כשהסוכר יורד — אלא מוסיפים גלוקוז לנוזלים וממשיכים אינסולין כדי לפנות קטונים בלי לגרום להיפוגליקמיה."
    },
    {
        question: "מה ההבדל העיקרי בין DKA ל-HHS?",
        options: [
            { text: "ב-HHS אין חמצת קטוטית משמעותית", correct: true },
            { text: "ב-HHS הקטונים גבוהים יותר והחמצת חמורה יותר", correct: false },
            { text: "HHS מופיע בעיקר ב-Type 1 ו-DKA בעיקר ב-Type 2", correct: false },
            { text: "ב-HHS הסוכר נמוך יותר וההכרה לרוב שמורה", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "HHS (מצב היפראוסמולרי היפרגליקמי) — בעיקר בסוכרת Type 2. סוכר גבוה מאוד והתייבשות קיצונית, אך בלי חמצת קטוטית משמעותית (יש מספיק אינסולין למנוע קטוזיס). אוסמולריות גבוהה מאוד, ירידה בהכרה."
    },
    {
        question: "מהו יעד ה-HbA1c המקובל בסוכרת כרונית?",
        options: [
            { text: "מתחת ל-7%", correct: true },
            { text: "מתחת ל-5.5%", correct: false },
            { text: "מתחת ל-10%", correct: false },
            { text: "מתחת ל-9%", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "יעד HbA1c בסוכרת כרונית הוא בדרך כלל מתחת ל-7%. בנוסף: לחץ דם <130/80, LDL נמוך (70-100 לפי סיכון), BMI תקין (18.5-25)."
    },
    {
        question: "מדוע יש להשהות מטפורמין לפני בדיקת CT עם חומר ניגוד?",
        options: [
            { text: "סיכון לחמצת לקטית אם חומר הניגוד יפגע בכליה", correct: true },
            { text: "סיכון להיפוגליקמיה קשה בשילוב עם חומר הניגוד", correct: false },
            { text: "מטפורמין מגביר את הסיכון לתגובה אלרגית לחומר ניגוד", correct: false },
            { text: "מטפורמין משבש את פיזור חומר הניגוד ואת איכות ההדמיה", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "חומר ניגוד יכול לפגוע בכליה (נפרופתיה). אם המטופל נוטל מטפורמין ויש פגיעה כלייתית — סיכון להצטברות מטפורמין ולחמצת לקטית. יש להשהות מטפורמין ~48 שעות ולחדש רק לאחר וידוא תפקוד כליה תקין."
    },
    {
        question: "אילו בדיקות מעקב יזום נדרשות בסוכרת כרונית?",
        options: [
            { text: "עיניים, רגליים, תפקודי כליה ומיקרואלבומינוריה", correct: true },
            { text: "בדיקת שמיעה, רנטגן חזה, ספירת דם ותפקודי כבד", correct: false },
            { text: "אקו לב, תפקודי ריאות, אולטרסאונד בטן וצפיפות עצם", correct: false },
            { text: "בדיקת שמיעה, CT ראש, תפקודי ריאה ובדיקת עור", correct: false }
        ],
        category: "סוכרת וסיבוכים חריפים",
        explanation: "מעקב יזום בסוכרת כולל: בדיקת עיניים (רטינופתיה), בדיקת רגליים (כף רגל סוכרתית), תפקודי כליה ובדיקת חלבון בשתן (מיקרואלבומינוריה)."
    },
    // ==================== הפרעות ADH ====================
    {
        question: "מהי ההפרעה ב-SIADH?",
        options: [
            { text: "עודף ADH → שימור מים → היפונתרמיה מדילול", correct: true },
            { text: "חוסר ADH → איבוד מים → היפרנתרמיה", correct: false },
            { text: "עודף אלדוסטרון → שימור נתרן → היפרנתרמיה", correct: false },
            { text: "עודף ADH → איבוד מים בשתן → היפרנתרמיה", correct: false }
        ],
        category: "הפרעות ADH",
        explanation: "ב-SIADH יש הפרשת ADH מוגברת → הכליה שומרת מים → דילול הנתרן (היפונתרמיה). השתן מועט ומרוכז, אוסמולריות דם נמוכה."
    },
    {
        question: "מהי ההפרעה ב-Diabetes Insipidus?",
        options: [
            { text: "חוסר פעולת ADH → איבוד מים → היפרנתרמיה", correct: true },
            { text: "עודף ADH → שימור מים → היפונתרמיה", correct: false },
            { text: "חוסר אינסולין → שתן מתוק → היפרגליקמיה", correct: false },
            { text: "עודף אלדוסטרון → איבוד אשלגן → היפוקלמיה", correct: false }
        ],
        category: "הפרעות ADH",
        explanation: "ב-Diabetes Insipidus יש חוסר ADH (מרכזי) או חוסר תגובה בכליה (נפרוגני) → איבוד מים → שתן מרובה ומדולל, היפרנתרמיה, אוסמולריות דם גבוהה."
    },
    {
        question: "כיצד מבדילים בין SIADH ל-Diabetes Insipidus לפי השתן?",
        options: [
            { text: "SIADH — שתן מועט ומרוכז; DI — שתן מרובה ומדולל", correct: true },
            { text: "SIADH — שתן מרובה ומדולל; DI — שתן מועט ומרוכז", correct: false },
            { text: "שניהם — שתן מרובה ומדולל, בדרגות חומרה שונות", correct: false },
            { text: "SIADH — שתן מועט ומדולל; DI — שתן מרובה ומרוכז", correct: false }
        ],
        category: "הפרעות ADH",
        explanation: "SIADH: ADH עודף → הכליה שומרת מים → שתן מועט ומרוכז (אוסמולריות שתן גבוהה). DI: חוסר ADH → הכליה לא שומרת מים → שתן מרובה ומדולל (אוסמולריות שתן נמוכה)."
    },
    {
        question: "מהו הטיפול העקרוני ב-SIADH?",
        options: [
            { text: "הגבלת נוזלים; במצב חמור — NaCl היפרטוני זהיר", correct: true },
            { text: "מתן נוזלים היפוטוניים; במצב חמור — Desmopressin", correct: false },
            { text: "מתן Desmopressin; במצב חמור — המודיאליזה דחופה", correct: false },
            { text: "הגבלת נתרן; במצב חמור — תיקון מהיר של הנתרן", correct: false }
        ],
        category: "הפרעות ADH",
        explanation: "ב-SIADH הגוף שומר מים — לכן הטיפול הוא הגבלת נוזלים. במצב חמור עם היפונתרמיה קשה — NaCl היפרטוני (3%) זהיר."
    },
    {
        question: "מהו הטיפול ב-Diabetes Insipidus מרכזי?",
        options: [
            { text: "Desmopressin והשלמת נוזלים", correct: true },
            { text: "הגבלת נוזלים ו-NaCl היפרטוני", correct: false },
            { text: "Furosemide והשלמת נוזלים", correct: false },
            { text: "אינסולין והגבלת נוזלים", correct: false }
        ],
        category: "הפרעות ADH",
        explanation: "ב-DI מרכזי יש חוסר ADH — הטיפול הוא Desmopressin (תחליף ADH סינתטי) והשלמת נוזלים."
    },
    {
        question: "טריק זיכרון: כיצד לזכור ש-Diabetes Insipidus גורם לשתן מרובה?",
        options: [
            { text: "השתן 'תפל' — מדולל ומרובה", correct: true },
            { text: "השתן 'מתוק' (mellitus) — מכיל סוכר", correct: false },
            { text: "השתן 'חמוץ' — pH נמוך ומרובה", correct: false },
            { text: "השתן 'כהה' — מרוכז ומועט", correct: false }
        ],
        category: "הפרעות ADH",
        explanation: "Diabetes Insipidus — השתן 'תפל' (insipid), מדולל ומרובה. לעומת זאת, ב-SIADH — 'S' כמו 'Save' — הגוף שומר מים → דילול הנתרן."
    },
    // ==================== הלם ====================
    {
        question: "מהו הלם (Shock)?",
        options: [
            { text: "תת-זילוח רקמתי — אספקת חמצן נמוכה מהצורך", correct: true },
            { text: "ירידה בלחץ הדם הסיסטולי מתחת ל-90 mmHg", correct: false },
            { text: "אובדן הכרה חולף עקב ירידה זמנית בזרימת דם למוח", correct: false },
            { text: "עלייה חדה בתצרוכת החמצן עקב חום גבוה", correct: false }
        ],
        category: "הלם",
        explanation: "הלם = תת-זילוח רקמתי. ללא טיפול → כשל איברים. סימן מעבדתי מרכזי משותף: לקטט גבוה."
    },
    {
        question: "מהו סימן המעבדה המרכזי המשותף לכל סוגי ההלם?",
        options: [
            { text: "לקטט גבוה", correct: true },
            { text: "סוכר גבוה", correct: false },
            { text: "המוגלובין נמוך", correct: false },
            { text: "קריאטינין גבוה", correct: false }
        ],
        category: "הלם",
        explanation: "לקטט הוא תוצר חילוף אנאירובי. כשיש תת-זילוח רקמתי, התאים עוברים לחילוף חומרים אנאירובי → לקטט עולה. לקטט >4 = חמור."
    },
    {
        question: "מהם המאפיינים הייחודיים של הלם נוירוגני?",
        options: [
            { text: "היפוטנשן עם ברדיקרדיה ועור חם", correct: true },
            { text: "היפוטנשן עם טכיקרדיה ועור קר ולח", correct: false },
            { text: "יתר לחץ דם עם ברדיקרדיה ונשימה לא סדירה", correct: false },
            { text: "היפוטנשן עם טכיקרדיה, חום ועור סמוק", correct: false }
        ],
        category: "הלם",
        explanation: "הלם נוירוגני (פגיעת עמוד שדרה) — אובדן טונוס סימפתטי. סימן ההיכר: היפוטנשן עם ברדיקרדיה ועור חם ויבש — שונה מכל שאר סוגי ההלם שבהם יש טכיקרדיה ועור קר."
    },
    {
        question: "מהו הטיפול הראשוני בהלם ספטי?",
        options: [
            { text: "אנטיביוטיקה מהירה, נוזלים ווזופרסורים", correct: true },
            { text: "אדרנלין IM, אנטיהיסטמין וסטרואידים", correct: false },
            { text: "הגבלת נוזלים, משתנים ואינוטרופים", correct: false },
            { text: "נוזלים, ואנטיביוטיקה רק לאחר תוצאות תרבית", correct: false }
        ],
        category: "הלם",
        explanation: "הלם ספטי — זיהום מערכתי → הרחבת כלי דם. טיפול: אנטיביוטיקה מהירה, נוזלים, וזופרסורים. סימנים: לקטט גבוה, רקע זיהומי, חום, בלבול."
    },
    {
        question: "מהו הטיפול הראשוני בהלם אנפילקטי?",
        options: [
            { text: "אדרנלין, חמצן, נוזלים ואנטיהיסטמין", correct: true },
            { text: "אנטיהיסטמין וסטרואידים, ואדרנלין אם אין שיפור", correct: false },
            { text: "אנטיביוטיקה, נוזלים ווזופרסורים", correct: false },
            { text: "סטרואידים IV, חמצן ומשתנים", correct: false }
        ],
        category: "הלם",
        explanation: "הלם אנפילקטי — תגובה אלרגית חריפה. סימנים: חשיפה לאלרגן, פריחה, קוצר נשימה/ברונכוספאזם, נפיחות. טיפול: אדרנלין, נוזלים, חמצן, אנטיהיסטמין/סטרואיד."
    },
    {
        question: "מהם שלבי ההלם?",
        options: [
            { text: "ראשוני → מפוצה → מתקדם → בלתי הפיך", correct: true },
            { text: "מפוצה → ראשוני → לא-מפוצה → בלתי הפיך", correct: false },
            { text: "ראשוני → לא-מפוצה → מפוצה → בלתי הפיך", correct: false },
            { text: "קל → בינוני → חמור → סופני", correct: false }
        ],
        category: "הלם",
        explanation: "4 שלבי הלם: 1) ראשוני (ללא תסמינים בולטים, לקטט מתחיל לעלות), 2) מפוצה (טכיקרדיה, עור קר, ל\"ד נשמר), 3) מתקדם (ל\"ד נמוך, בלבול, חמצת), 4) בלתי הפיך (כשל רב-מערכתי)."
    },
    {
        question: "בשלב המפוצה של ההלם, מה מאפשר שמירה על לחץ דם?",
        options: [
            { text: "מערכת סימפתטית ו-RAAS", correct: true },
            { text: "הפרשת ANP ופפטידים נטריאורטיים", correct: false },
            { text: "הרחבת כלי דם היקפיים ועלייה בתפוקת השתן", correct: false },
            { text: "ירידה בקצב הלב ובצריכת החמצן", correct: false }
        ],
        category: "הלם",
        explanation: "בשלב המפוצה הגוף מפצה באמצעות המערכת הסימפתטית ו-RAAS. סימנים: טכיקרדיה, נשימה מהירה, עור קר, שתן מועט, מילוי קפילרי מואט — אך ל\"ד עדיין נשמר."
    },
    {
        question: "מהו מילוי קפילרי (Capillary Refill) תקין?",
        options: [
            { text: "פחות מ-3 שניות", correct: true },
            { text: "פחות מ-5 שניות", correct: false },
            { text: "פחות משנייה אחת", correct: false },
            { text: "פחות מ-10 שניות", correct: false }
        ],
        category: "הלם",
        explanation: "מילוי קפילרי תקין הוא פחות מ-3 שניות. בשלב המתקדם של הלם, מילוי קפילרי >3-4 שניות מעיד על תת-זילוח חמור."
    },
    {
        question: "מהו הטיפול בהלם היפו-וולמי/דימומי?",
        options: [
            { text: "החזרת נפח (נוזלים/דם) ועצירת הדימום", correct: true },
            { text: "אנטיביוטיקה מהירה ווזופרסורים", correct: false },
            { text: "אדרנלין, אנטיהיסטמין וסטרואידים", correct: false },
            { text: "אינוטרופים, משתנים והגבלת נוזלים", correct: false }
        ],
        category: "הלם",
        explanation: "הלם היפו-וולמי/דימומי — אובדן נפח/דם. סימנים: טכיקרדיה, ל\"ד נמוך, שתן מועט, עור קר ולח. טיפול: החזרת נוזלים/דם, עצירת מקור הדימום."
    },
    // ==================== כאב ====================
    {
        question: "מהו ההבדל בין כאב נוציצפטיבי סומטי לכאב נוציצפטיבי ויסצרלי?",
        options: [
            { text: "סומטי — חד וממוקם; ויסצרלי — עמום ומפושט", correct: true },
            { text: "סומטי — עמום ומפושט; ויסצרלי — חד וממוקם", correct: false },
            { text: "סומטי — שורף ומחשמל; ויסצרלי — חד וממוקם", correct: false },
            { text: "סומטי — מאיברים פנימיים; ויסצרלי — מעור ושריר", correct: false }
        ],
        category: "כאב",
        explanation: "כאב נוציצפטיבי סומטי — מקורו בעור, שריר, עצם, מפרק. חד, ממוקם. כאב נוציצפטיבי ויסצרלי — מקורו באיברים פנימיים (קרביים). עמום, מפושט, קשה לאיתור, מלווה בחילה/לחץ פנימי."
    },
    {
        question: "מהם המאפיינים של כאב נוירופתי?",
        options: [
            { text: "שורף, נימול, 'מחשמל' — פגיעה בעצב עצמו", correct: true },
            { text: "חד וממוקם — גירוי קולטנים בעור ובשריר", correct: false },
            { text: "עמום ומפושט — גירוי קולטנים באיברים פנימיים", correct: false },
            { text: "פועם ולוחץ — הרחבת כלי דם במוח", correct: false }
        ],
        category: "כאב",
        explanation: "כאב נוירופתי — פגיעה/גירוי בעצב עצמו. אופי: שורף, נימול, 'מחשמל'. אופייני לנוירופתיה סוכרתית. לעיתים מופיע שעות אחרי האירוע."
    },
    {
        question: "מהו כאב מוקרן (Referred Pain)?",
        options: [
            { text: "כאב המורגש באזור מרוחק ממקורו", correct: true },
            { text: "כאב שנמשך מעבר לזמן הריפוי הצפוי", correct: false },
            { text: "כאב שנגרם מגירוי ישיר של סיב עצבי", correct: false },
            { text: "כאב שנמשך גם לאחר קטיעת האיבר", correct: false }
        ],
        category: "כאב",
        explanation: "כאב מוקרן (Referred Pain) — כאב שמורגש באזור אחר ממקורו. דוגמה קלאסית: כאב לב המוקרן ליד שמאל או לסת."
    },
    {
        question: "לפי סולם WHO לטיפול בכאב, מהו הטיפול בכאב קל (מדרגה 1)?",
        options: [
            { text: "פרצטמול, דיפירון או NSAIDs", correct: true },
            { text: "טרמדול או קודאין — אופיואידים חלשים", correct: false },
            { text: "מורפין או פנטניל — אופיואידים חזקים", correct: false },
            { text: "מורפין במינון נמוך בשילוב פרצטמול", correct: false }
        ],
        category: "כאב",
        explanation: "סולם WHO: מדרגה 1 (כאב קל) — לא אופיואידים: פרצטמול (Acamol), דיפירון (Optalgin), NSAIDs (Voltaren). מדרגה 2 — אופיואידים חלשים (טרמדול, קודאין). מדרגה 3 — אופיואידים חזקים (מורפין, פנטניל)."
    },
    {
        question: "מהי PCA (Patient-Controlled Analgesia)?",
        options: [
            { text: "מתן עצמי של משכך בלחיצה, עם מגבלות בטיחות", correct: true },
            { text: "משאבה שבה האחות קובעת מנה קבועה לפי שעון", correct: false },
            { text: "משאבה המזליפה משכך ברצף ללא אפשרות לתוספת", correct: false },
            { text: "משאבה שבה המטופל קובע לעצמו מינון ללא הגבלה", correct: false }
        ],
        category: "כאב",
        explanation: "PCA — משאבה שמאפשרת למטופל לתת לעצמו מנת משכך (לרוב אופיואיד) בלחיצה, עם הגבלות בטיחות (מנה מקסימלית, נעילת זמן). נפוץ לכאב פוסט-ניתוחי בינוני-חזק."
    },
    {
        question: "מהם שיקולי הבטיחות העיקריים בבחירת משכך כאב?",
        options: [
            { text: "NSAIDs — זהירות בכליה/דימום; אופיואידים — דיכוי נשימתי", correct: true },
            { text: "NSAIDs — דיכוי נשימתי; אופיואידים — פגיעה כלייתית ודימום", correct: false },
            { text: "NSAIDs — עצירות ותלות; אופיואידים — כיב פפטי ודימום", correct: false },
            { text: "NSAIDs — היפרגליקמיה; אופיואידים — יתר לחץ דם ודימום", correct: false }
        ],
        category: "כאב",
        explanation: "NSAIDs — זהירות בפגיעה כלייתית, דימום, כיב פפטי. אופיואידים — מעקב אחר דיכוי נשימתי ולחץ דם. יש להתאים את המשכך למצב הקליני (תפקוד כליה, נשימה, ל\"ד)."
    },
    {
        question: "מהו ההבדל בין כאב חריף לכאב כרוני?",
        options: [
            { text: "חריף — קצר-טווח; כרוני — מעל ~3 חודשים", correct: true },
            { text: "חריף — נמשך עד חצי שנה; כרוני — מעל שנה", correct: false },
            { text: "חריף — חזק יותר; כרוני — חלש ומפושט יותר", correct: false },
            { text: "חריף — ממוקם; כרוני — נמשך מעל שבועיים", correct: false }
        ],
        category: "כאב",
        explanation: "כאב חריף הוא קצר-טווח ומשמש 'אזעקה' (אחרי ניתוח/פציעה). כאב כרוני נמשך מעבר לזמן הריפוי הצפוי (~3 חודשים ומעלה)."
    },
    // ==================== סיבוכים פוסט-ניתוחיים ====================
    {
        question: "מהם שלושת הגורמים במשולש Virchow לסיכון לפקקת ורידים עמוקים (DVT)?",
        options: [
            { text: "סטזיס, פגיעה אנדותלית וקרישיות יתר", correct: true },
            { text: "היפוקסיה, היפרקפניה וחמצת נשימתית", correct: false },
            { text: "סטזיס, יתר לחץ דם וירידה בטסיות הדם", correct: false },
            { text: "תרומבוציטופניה, התייבשות וחום גבוה", correct: false }
        ],
        category: "סיבוכים פוסט-ניתוחיים",
        explanation: "משולש Virchow — שלושת גורמי הסיכון ל-DVT: סטזיס/חוסר תנועה (אחרי ניתוח, ריתוק למיטה), פגיעה בדופן כלי דם, נטייה לקרישיות יתר."
    },
    {
        question: "מהם התסמינים הקלאסיים של תסחיף ריאתי (PE)?",
        options: [
            { text: "קוצר נשימה פתאומי, כאב פלאוריטי וטכיקרדיה", correct: true },
            { text: "חום גבוה, שיעול עם ליחה מוגלתית וחרחורים", correct: false },
            { text: "קוצר נשימה הדרגתי, ליחה ורודה מוקצפת וברדיקרדיה", correct: false },
            { text: "כאב חזה לוחץ המוקרן ליד שמאל והזעה", correct: false }
        ],
        category: "סיבוכים פוסט-ניתוחיים",
        explanation: "תסחיף ריאתי (PE) — קריש שנודד לריאה. תסמינים: קוצר נשימה פתאומי, כאב חזה פלאוריטי, טכיקרדיה, ירידת סטורציה, ירידת ל\"ד. קלאסי 24+ שעות אחרי ניתוח."
    },
    {
        question: "מהי הבדיקה המעבדתית הראשונית לשלילת PE/DVT?",
        options: [
            { text: "D-dimer", correct: true },
            { text: "Troponin", correct: false },
            { text: "Procalcitonin", correct: false },
            { text: "LDH", correct: false }
        ],
        category: "סיבוכים פוסט-ניתוחיים",
        explanation: "D-dimer: גבוה — חשד לקריש (תומך ב-PE/DVT); שלילי — שולל קריש בסבירות גבוהה. אבחנה ודאית של PE: אנגיו ריאות CT. Troponin שייך ל-MI, לא ל-PE."
    },
    {
        question: "מהי הסיבה השכיחה ביותר לחום ביום הראשון אחרי ניתוח?",
        options: [
            { text: "תמט ריאה (Atelectasis)", correct: true },
            { text: "זיהום בדרכי השתן", correct: false },
            { text: "זיהום בפצע הניתוח", correct: false },
            { text: "פקקת ורידים עמוקים (DVT)", correct: false }
        ],
        category: "סיבוכים פוסט-ניתוחיים",
        explanation: "ציר הזמן של חום פוסט-ניתוחי (5 W's): יום 0-1: Wind (תמט ריאה), יום 1-3: Water (זיהום שתן), יום 3-5: Walking (DVT/זיהום), יום 5-7: Wound (זיהום פצע), כל זמן: Wonder drugs (תרופות)."
    },
    {
        question: "מהי Atelectasis (תמט ריאה)?",
        options: [
            { text: "קריסת נאדיות ריאה", correct: true },
            { text: "דלקת זיהומית בנאדיות הריאה", correct: false },
            { text: "חסימת עורק ריאתי על ידי קריש", correct: false },
            { text: "הצטברות נוזל בחלל הפלאורה", correct: false }
        ],
        category: "סיבוכים פוסט-ניתוחיים",
        explanation: "Atelectasis — קריסת נאדיות ריאה. נובע מנשימה שטחית, כאב והפרשות אחרי ניתוח. מניעה: נשימות עמוקות, ספירומטריה מעודדת, תנועה מוקדמת."
    },
    {
        question: "מהם עקרונות המניעה של VAP (דלקת ריאות הקשורה להנשמה)?",
        options: [
            { text: "הרמת ראש המיטה ל-30°-45°, היגיינת פה, חופשת הרגעה", correct: true },
            { text: "שכיבה שטוחה, הרגעה עמוקה רציפה ושאיבות תכופות", correct: false },
            { text: "הרמת ראש המיטה ל-10°, אנטיביוטיקה מונעת והרגעה רציפה", correct: false },
            { text: "החלפת צנרת המנשם מדי יום ושכיבה שטוחה", correct: false }
        ],
        category: "סיבוכים פוסט-ניתוחיים",
        explanation: "חבילת מניעת VAP: הרמת ראש המיטה ל-30°-45° (לא שטוח!), טיפול פה וכלורהקסידין, 'חופשת הרגעה' יומית והערכת מוכנות לגמילה, שאיבת הפרשות תת-גלוטיות, מניעת כיב לחץ ופקקת."
    },
    {
        question: "מהו תסחיף שומן (Fat Embolism)?",
        options: [
            { text: "חלקיקי שומן בדם אחרי שבר בעצם ארוכה", correct: true },
            { text: "קריש דם מורידי הרגליים שנודד לעורק הריאה", correct: false },
            { text: "הצטברות שומן בדופן העורקים הכליליים", correct: false },
            { text: "חסימת כלי דם במוח על ידי בועת אוויר", correct: false }
        ],
        category: "סיבוכים פוסט-ניתוחיים",
        explanation: "תסחיף שומן — בעיקר אחרי שברים בעצמות ארוכות. חלקיקי שומן נכנסים למחזור הדם וגורמים למצוקה נשימתית, פריחה פטכיאלית ובלבול."
    },
    {
        question: "מהם הסימנים של בצקת ריאות?",
        options: [
            { text: "חרחורים בבסיסים, קוצר נשימה, ליחה מוקצפת ורודה", correct: true },
            { text: "צפצופים וסטרידור, קוצר נשימה וליחה צהובה", correct: false },
            { text: "שקט נשימתי בצד אחד, כאב חזה חד וסטיית קנה", correct: false },
            { text: "חום גבוה, ליחה מוגלתית ונשימה סימפונית ממוקדת", correct: false }
        ],
        category: "סיבוכים פוסט-ניתוחיים",
        explanation: "בצקת ריאות — הצטברות נוזל בריאות. סימנים: חרחורים (Crackles/Rales) בבסיסים, קוצר נשימה, ליחה מוקצפת ורודה. סיבות: אי-ספיקת לב, עומס נוזלים, אי-ספיקת כליה."
    },
    // ==================== עירוי דם ====================
    {
        question: "מהי תגובת TACO בעירוי דם?",
        options: [
            { text: "עומס נוזלים — בצקת ריאות ויתר ל\"ד", correct: true },
            { text: "פגיעת ריאה חיסונית — מצוקה נשימתית עם תת ל\"ד", correct: false },
            { text: "אי-התאמת סוג דם — המוליזה וכאב מותני", correct: false },
            { text: "תגובה אלרגית — פריחה, גרד וברונכוספאזם", correct: false }
        ],
        category: "עירוי דם",
        explanation: "TACO (Transfusion-Associated Circulatory Overload) — עומס נוזלים, בעיקר בחולה לב/כליה. סימנים: בצקת ריאות מעומס, קוצר נשימה, חרחורים, יתר ל\"ד, גודש. טיפול: האטה/הפסקת העירוי, ישיבה זקופה, חמצן, משתן (פוסיד)."
    },
    {
        question: "מהי תגובת TRALI בעירוי דם?",
        options: [
            { text: "פגיעת ריאה חיסונית — מצוקה נשימתית חריפה", correct: true },
            { text: "עומס נוזלים — בצקת ריאות, יתר ל\"ד וגודש ורידי", correct: false },
            { text: "זיהום חיידקי ממנת הדם — חום גבוה והלם ספטי", correct: false },
            { text: "תגובה אלרגית — פריחה וגרד", correct: false }
        ],
        category: "עירוי דם",
        explanation: "TRALI (Transfusion-Related Acute Lung Injury) — תגובה חיסונית בריאות הגורמת למצוקה נשימתית חריפה תוך שעות מהעירוי."
    },
    {
        question: "מהם הסימנים של תגובה המוליטית בעירוי דם?",
        options: [
            { text: "חום, צמרמורת, כאב גב/מותן, שתן כהה", correct: true },
            { text: "פריחה, גרד, סרפדת ונפיחות בשפתיים", correct: false },
            { text: "קוצר נשימה, חרחורים ויתר לחץ דם", correct: false },
            { text: "עלייה קלה בחום וצמרמורת ללא סימנים נוספים", correct: false }
        ],
        category: "עירוי דם",
        explanation: "תגובה המוליטית — אי-התאמת סוג דם. סימנים: חום, צמרמורת, כאב גב/מותן, שתן כהה. זהו מצב חירום. חייבים להפסיק עירוי מיד."
    },
    {
        question: "מהו ההבדל בין תגובה חומית (Febrile) לתגובה המוליטית בעירוי דם?",
        options: [
            { text: "חומית — ללא המוליזה; המוליטית — כאב גב ושתן כהה", correct: true },
            { text: "חומית — שתן כהה וכאב גב; המוליטית — חום קל", correct: false },
            { text: "חומית — אי-התאמת ABO; המוליטית — תגובה לטסיות", correct: false },
            { text: "חומית — מצב חירום; המוליטית — חולפת מעצמה", correct: false }
        ],
        category: "עירוי דם",
        explanation: "תגובה חומית (Febrile) — תגובה לכדוריות לבנות, חום וצמרמורת ללא המוליזה. תגובה המוליטית — אי-התאמת סוג דם, חום, כאב גב/מותן, שתן כהה — מצב חירום."
    },
    {
        question: "TACO שכיח במיוחד בחולה עם:",
        options: [
            { text: "אי-ספיקת לב שמקבל כמה מנות דם", correct: true },
            { text: "סוכרת מאוזנת שמקבל מנת דם אחת", correct: false },
            { text: "תרומבוציטופניה שמקבל מנות טסיות", correct: false },
            { text: "אנמיה כרונית קלה בגיל צעיר", correct: false }
        ],
        category: "עירוי דם",
        explanation: "TACO שכיח בחולה עם אי-ספיקת לב שמקבל כמה מנות דם. הטיפול: האטה/הפסקת העירוי, ישיבה זקופה, חמצן, ולרוב משתן (פוסיד) להפנות את עודף הנוזל."
    },
    // ==================== זיהום בדרכי שתן ====================
    {
        question: "מהם התסמינים של ציסטיטיס (דלקת בשלפוחית)?",
        options: [
            { text: "צריבה, תכיפות ודחיפות במתן שתן", correct: true },
            { text: "חום גבוה, כאב מותני וצמרמורות", correct: false },
            { text: "שתן מרובה ומדולל וצמא מוגבר", correct: false },
            { text: "שתן כהה, צהבת וכאב בבטן העליונה", correct: false }
        ],
        category: "זיהום בדרכי שתן",
        explanation: "ציסטיטיס (Cystitis) — דלקת בשלפוחית (דרכי שתן תחתונות). תסמינים: צריבה, תכיפות, דחיפות במתן שתן."
    },
    {
        question: "מהם התסמינים של פיאלונפריטיס (זיהום בכליה)?",
        options: [
            { text: "חום גבוה, כאב מותני ותחושה כללית רעה", correct: true },
            { text: "צריבה ותכיפות במתן שתן, ללא סימנים מערכתיים", correct: false },
            { text: "שתן מרובה ומדולל עם צמא מוגבר", correct: false },
            { text: "כאב חזה וקוצר נשימה עם חום נמוך", correct: false }
        ],
        category: "זיהום בדרכי שתן",
        explanation: "פיאלונפריטיס (Pyelonephritis) — זיהום בכליה (דרכי שתן עליונות). תסמינים: חום גבוה, כאב מותני, הרגשה כללית רעה."
    },
    {
        question: "מהו הצירוף המחשיד ביותר לזיהום בדרכי שתן במקלון שתן (Dipstick)?",
        options: [
            { text: "Nitrites + Leukocyte Esterase חיוביים", correct: true },
            { text: "Protein + Glucose חיוביים", correct: false },
            { text: "Ketones + Urobilinogen חיוביים", correct: false },
            { text: "Hemoglobin + Protein חיוביים", correct: false }
        ],
        category: "זיהום בדרכי שתן",
        explanation: "הצירוף המחשיד ביותר: Nitrites חיוביות (חיידקים גראם-שליליים כמו E. coli שהופכים חנקה לחנקתית) + Leukocyte Esterase חיובי (כדוריות לבנות/דלקת) + חיידקים."
    },
    {
        question: "מה מסמנות Nitrites חיוביות בבדיקת שתן?",
        options: [
            { text: "חיידקים גראם-שליליים (כמו E. coli)", correct: true },
            { text: "חיידקים גראם-חיוביים (כמו Enterococcus)", correct: false },
            { text: "נוכחות כדוריות לבנות ודלקת", correct: false },
            { text: "נוכחות דם בשתן (Hematuria)", correct: false }
        ],
        category: "זיהום בדרכי שתן",
        explanation: "Nitrites חיוביות — חיידקים גראם-שליליים (כמו E. coli) שהופכים חנקה (Nitrate) לחנקתית (Nitrite). ממצא מאוד מחשיד לזיהום בדרכי שתן."
    },
    // ==================== הערכה סיעודית ====================
    {
        question: "מהו סדר הפעולות לפי גישת ABCDE בכל מצב חריף?",
        options: [
            { text: "Airway → Breathing → Circulation → Disability → Exposure", correct: true },
            { text: "Breathing → Airway → Circulation → Disability → Exposure", correct: false },
            { text: "Circulation → Airway → Breathing → Exposure → Disability", correct: false },
            { text: "Disability → Circulation → Breathing → Airway → Exposure", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "ABCDE: A — Airway (נתיב אוויר פתוח), B — Breathing (נשימה וסטורציה), C — Circulation (דופק, ל\"ד, גישה ורידית, ECG), D — Disability (הערכה נוירולוגית, GCS), E — Exposure (חשיפה, חום, בדיקה גופנית)."
    },
    {
        question: "מהו GCS (Glasgow Coma Scale)?",
        options: [
            { text: "כלי להערכת רמת הכרה", correct: true },
            { text: "סולם להערכת עוצמת כאב", correct: false },
            { text: "מדד להערכת סיכון לפצעי לחץ", correct: false },
            { text: "כלי להערכת סיכון לנפילות", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "GCS (Glasgow Coma Scale) — כלי להערכת רמת הכרה. בודק שלושה מרכיבים: פקיחת עיניים (E), תגובה מילולית (V), תגובה מוטורית (M)."
    },
    {
        question: "מהו I&O (Intake & Output)?",
        options: [
            { text: "מעקב אחר כניסת נוזלים מול תפוקת שתן", correct: true },
            { text: "מעקב אחר צריכת קלוריות מול המשקל", correct: false },
            { text: "מעקב אחר צריכת חמצן מול פליטת CO₂", correct: false },
            { text: "מעקב אחר לחץ הדם מול קצב הלב", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "I&O (Intake & Output) — מעקב אחר כניסת נוזלים מול תפוקת שתן. קריטי באי-ספיקת כליה, הלם, והפרעות נתרן."
    },
    {
        question: "מהו כלל ROME לפענוח ABG?",
        options: [
            { text: "Respiratory Opposite, Metabolic Equal — כיוון ה-pH ביחס לגורם", correct: true },
            { text: "Respiratory Equal, Metabolic Opposite — כיוון ה-pH ביחס לגורם", correct: false },
            { text: "Renal Output, Metabolic Excess — הערכת הפיצוי הכלייתי", correct: false },
            { text: "Respiratory Origin, Metabolic Effect — זיהוי מקור החמצת", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "ROME: בבעיה נשימתית — pH ו-pCO₂ הולכים בכיוונים הפוכים (Respiratory Opposite). בבעיה מטבולית — pH ו-HCO₃ הולכים יחד באותו כיוון (Metabolic Equal)."
    },
    {
        question: "אשלגן מעל 6.5 עם גלי T חדים והרחבת QRS מעיד על:",
        options: [
            { text: "היפרקלמיה מסכנת חיים — טיפול דחוף", correct: true },
            { text: "היפוקלמיה חמורה — מתן אשלגן IV דחוף", correct: false },
            { text: "היפוקלצמיה חריפה — מתן סידן גלוקונאט", correct: false },
            { text: "היפרמגנזמיה — הפסקת עירוי המגנזיום", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "K⁺ > 6.5 עם גלי T חדים והרחבת QRS — היפרקלמיה מסכנת חיים. דורש טיפול דחוף: סידן IV (מגן על הלב), אינסולין+גלוקוז, סלבוטמול, ולעיתים דיאליזה."
    },
    {
        question: "לחץ דם נמוך + טכיקרדיה + עור קר + שתן מועט — חשד ל:",
        options: [
            { text: "הלם (היפו-וולמי/ספטי)", correct: true },
            { text: "הלם נוירוגני (ספינלי)", correct: false },
            { text: "תגובה וזו-וגלית (עילפון)", correct: false },
            { text: "היפותרמיה קלה", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "ל\"ד נמוך + טכיקרדיה + עור קר + שתן מועט = הלם (היפו-וולמי או ספטי). לעומת זאת, הלם נוירוגני מאופיין בברדיקרדיה + עור חם."
    },
    {
        question: "נתרן נמוך + שתן מרוכז + אוסמולריות דם נמוכה — חשד ל:",
        options: [
            { text: "SIADH", correct: true },
            { text: "Diabetes Insipidus", correct: false },
            { text: "אי-ספיקת כליה", correct: false },
            { text: "פוליפסיה פסיכוגנית", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "Na↓ + שתן מרוכז + אוסמולריות דם נמוכה = SIADH (עודף ADH → שימור מים → דילול נתרן). לעומת Diabetes Insipidus: Na↑ + שתן מרובה + אוסמולריות גבוהה."
    },
    {
        question: "קוצר נשימה פתאומי + ירידת סטורציה אחרי ניתוח — חשד ל:",
        options: [
            { text: "תסחיף ריאתי (PE)", correct: true },
            { text: "תמט ריאה", correct: false },
            { text: "דלקת ריאות", correct: false },
            { text: "התקף אסתמה", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "קוצר נשימה פתאומי + ירידת סטורציה אחרי ניתוח = חשד לתסחיף ריאתי (PE). בדיקה: D-dimer (שלילי שולל), ואבחנה ודאית באנגיו ריאות CT."
    },
    {
        question: "חרחורים + קוצר נשימה במהלך/אחרי עירוי דם — חשד ל:",
        options: [
            { text: "TACO (עומס נוזלים מעירוי)", correct: true },
            { text: "TRALI (פגיעת ריאה חריפה)", correct: false },
            { text: "תגובה אלרגית (אנפילקסיס)", correct: false },
            { text: "תגובה המוליטית חריפה", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "חרחורים + קוצר נשימה במהלך/אחרי עירוי דם = TACO (עומס נוזלים). טיפול: האטה/הפסקת העירוי, ישיבה זקופה, חמצן, משתן."
    },
    {
        question: "מהי סכנת תיקון מהיר מדי של היפונתרמיה?",
        options: [
            { text: "ODS — נזק מוחי בלתי הפיך", correct: true },
            { text: "בצקת מוחית — עליית לחץ תוך-גולגולתי", correct: false },
            { text: "היפרקלמיה — הפרעות קצב מסכנות חיים", correct: false },
            { text: "היפוגליקמיה — ירידה בהכרה", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "תיקון מהיר מדי של היפונתרמיה (~20 mEq בכמה שעות) עלול לגרום ל-ODS (Central Pontine Myelinolysis) — נזק מוחי בלתי הפיך. נדרש: קצב עלייה מבוקר (8-10 mEq/L ביממה), ניטור נתרן תכוף (כל 2-4 שעות)."
    },
    {
        question: "מהי סכנת מתן ביקרבונט מהיר בחמצת חמורה (כמו DKA)?",
        options: [
            { text: "החמצת מוחית פרדוקסלית והיפוקלמיה", correct: true },
            { text: "היפרקלמיה והחמרה של החמצת הסיסטמית", correct: false },
            { text: "היפרגליקמיה ועלייה חדה ברמת הקטונים", correct: false },
            { text: "ברדיקרדיה ועלייה בתנגודת כלי הדם ההיקפיים", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "מתן ביקרבונט מהיר בחמצת חמורה עלול לגרום ל: 1) החמצת מוחית פרדוקסלית (CO₂ חוצה מחסום דם-מוח), 2) הסטה שמאלה של עקומת המוגלובין-חמצן (היפוקסיה רקמתית), 3) היפוקלמיה (K נכנס לתאים), 4) היפרנתרמיה ועומס נוזלים."
    },
    // ==================== אסתמה ו-COPD (מיקוד למבחן) ====================
    {
        question: "מהי תמונת הגזים באסתמה קלה-בינונית?",
        options: [
            { text: "אלקלוזיס נשימתי — pCO₂ נמוך, pH גבוה", correct: true },
            { text: "חמצת נשימתית חריפה — pCO₂ גבוה, pH נמוך", correct: false },
            { text: "חמצת מטבולית — HCO₃ נמוך, pH נמוך", correct: false },
            { text: "אלקלוזיס מטבולי — HCO₃ גבוה, pH גבוה מאוד", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "באסתמה קלה-בינונית החולה נושם מהר (היפרוונטילציה) → מוציא CO₂ → pCO₂ יורד → pH עולה = אלקלוזיס נשימתי."
    },
    {
        question: "מהי תמונת הגזים באסתמה קשה?",
        options: [
            { text: "pCO₂ תקין — סימן לעייפות שרירים", correct: true },
            { text: "pCO₂ נמוך מאוד — פיצוי יעיל", correct: false },
            { text: "pCO₂ תקין — סימן מרגיע לשיפור", correct: false },
            { text: "pH גבוה מאוד — אלקלוזיס נשימתי חמור", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "באסתמה קשה, pCO₂ תקין הוא סימן מאיים (ולא מרגיע!) — החולה כבר לא מצליח לפצות בהיפרוונטילציה כי שרירי הנשימה מתעייפים. זהו שלב מעבר לכשל נשימתי."
    },
    {
        question: "מהי תמונת הגזים באסתמה קשה מאוד / כשל נשימתי ממשמש ובא?",
        options: [
            { text: "חמצת נשימתית — pCO₂ גבוה, pH נמוך", correct: true },
            { text: "אלקלוזיס נשימתי — pCO₂ נמוך, pH גבוה", correct: false },
            { text: "אלקלוזיס מטבולי — HCO₃ גבוה, pH גבוה", correct: false },
            { text: "חמצת מטבולית — HCO₃ נמוך, pCO₂ תקין", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "באסתמה קשה מאוד: שרירי הנשימה נכשלים → CO₂ מצטבר → חמצת נשימתית (pCO₂ גבוה, pH נמוך). זהו מצב חירום הדורש אינטובציה דחופה."
    },
    {
        question: "מהו ההבדל העיקרי בין אסתמה ל-COPD?",
        options: [
            { text: "אסתמה הפיכה והתקפית; COPD בלתי הפיכה ומתקדמת", correct: true },
            { text: "אסתמה בלתי הפיכה ומתקדמת; COPD הפיכה והתקפית", correct: false },
            { text: "אסתמה קשורה בעיקר לעישון; COPD קשורה לאלרגנים", correct: false },
            { text: "אסתמה לא מגיבה לברונכודילטורים; COPD מגיבה היטב", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "אסתמה: חסימה הפיכה, מתחילה בגיל צעיר, מופעלת מטריגרים (אלרגנים, מאמץ), תקינה בין ההתקפים, מגיבה היטב לברונכודילטורים. COPD: חסימה בלתי הפיכה ומתקדמת, מבוגרים, קשורה לעישון, תסמינים מתמשכים."
    },
    {
        question: "מהו הטיפול בהתקף אסתמה?",
        options: [
            { text: "ונטולין, אירובנט וסטרואידים; במצב קשה מגנזיום IV", correct: true },
            { text: "אנטיביוטיקה ומשתנים IV; במצב קשה מורפין ותרופות הרגעה", correct: false },
            { text: "פורוסמיד וחמצן במסכה; במצב קשה דיגוקסין IV", correct: false },
            { text: "אנטיהיסטמינים ומוקוליטיקה; במצב קשה פרופרנולול IV", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "טיפול באסתמה: 1) ונטולין (Salbutamol) — אגוניסט בטא-2 קצר טווח, מרחיב סמפונות. 2) אירובנט (Ipratropium) — אנטי-כולינרגי, מרחיב סמפונות. 3) סטרואידים (IV/פומי). 4) במצב קשה: אמינופילין IV ומגנזיום IV להרפיית שריר חלק."
    },
    {
        question: "מהו תפקיד המגנזיום IV בטיפול באסתמה קשה?",
        options: [
            { text: "הרפיית שריר חלק בדרכי האוויר", correct: true },
            { text: "תיקון היפומגנזמיה נלווית", correct: false },
            { text: "הפחתת הדלקת בדרכי האוויר", correct: false },
            { text: "מניעת הפרעות קצב מסלבוטמול", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "מגנזיום IV ניתן באסתמה קשה שלא מגיבה לטיפול ראשוני. הוא גורם להרפיית שריר חלק של דרכי האוויר (ברונכודילטציה)."
    },
    {
        question: "מהו תפקיד הוונטולין (Salbutamol) בטיפול באסתמה?",
        options: [
            { text: "אגוניסט בטא-2 קצר טווח — מרחיב סמפונות במהירות", correct: true },
            { text: "אגוניסט בטא-2 ארוך טווח — טיפול מונע יומי לשליטה", correct: false },
            { text: "אנטי-כולינרגי — מרחיב סמפונות ומייבש הפרשות ריריות", correct: false },
            { text: "סטרואיד בשאיפה — מפחית דלקת כרונית", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "ונטולין (Salbutamol) הוא אגוניסט בטא-2 קצר טווח (SABA). מרחיב את הסמפונות במהירות, תרופת הצלה ראשונה בהתקף אסתמה."
    },
    {
        question: "מהו תפקיד האירובנט (Ipratropium) בטיפול באסתמה?",
        options: [
            { text: "אנטי-כולינרגי — מרחיב סמפונות ומפחית הפרשות", correct: true },
            { text: "אגוניסט בטא-2 קצר טווח — מרחיב סמפונות במהירות", correct: false },
            { text: "סטרואיד בשאיפה — מפחית דלקת ובצקת ברירית הסמפונות", correct: false },
            { text: "מעכב לויקוטריאנים — מונע התכווצות של הסמפונות", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "אירובנט (Ipratropium/Atrovent) הוא אנטי-כולינרגי (אנטימוסקריני). מרחיב סמפונות ומפחית הפרשות. ניתן יחד עם ונטולין בהתקף בינוני-קשה."
    },
    {
        question: "בחולה COPD, מהו הדגש החשוב במתן חמצן?",
        options: [
            { text: "ריכוז מבוקר (מסכת ונטורי) — סכנת דיכוי נשימתי", correct: true },
            { text: "ריכוז גבוה (Non-Rebreather) — תיקון היפוקסיה", correct: false },
            { text: "משקפי חמצן 6-10 ליטר — לשמירה על סטורציה 100%", correct: false },
            { text: "הימנעות מחמצן — סכנת החמרת חמצת מטבולית", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "בחולי COPD הנשימה מונעת על ידי היפוקסיה (Hypoxic Drive). מתן חמצן בריכוז גבוה מדי עלול לגרום לדיכוי נשימתי (Oxygen Induced Hypoventilation). לכן ניתן חמצן בריכוז מדויק ומבוקר — מסכת ונטורי."
    },
    {
        question: "מתי ניתנת מסכת BiPAP לחולה COPD?",
        options: [
            { text: "בהחמרת COPD — תמיכה לא-פולשנית עם שני לחצים", correct: true },
            { text: "בהחמרת COPD — תמיכה פולשנית דרך טובוס תוך-קני", correct: false },
            { text: "באסתמה קלה — לחץ חיובי אחיד בשאיפה ובנשיפה", correct: false },
            { text: "בחולה COPD יציב — חמצן בזרימה גבוהה במשקפי אף", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "BiPAP (Bilevel Positive Airway Pressure) ניתנת בהחמרת COPD כתמיכה נשימתית לא-פולשנית. מספקת שני לחצים: לחץ גבוה בשאיפה (IPAP) ולחץ נמוך בנשיפה (EPAP), עוזרת להוציא CO₂."
    },
    {
        question: "מתי ניתנת מסכת CPAP לחולה COPD?",
        options: [
            { text: "COPD עם BMI גבוה ודום נשימה בשינה", correct: true },
            { text: "COPD בהחמרה חריפה עם עליית pCO₂ ניכרת", correct: false },
            { text: "COPD עם חום גבוה ודלקת ריאות חיידקית", correct: false },
            { text: "COPD לאחר ניתוח בטני לשיפור השיעול", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "CPAP (Continuous Positive Airway Pressure) ניתנת לחולה COPD עם BMI גבוה ונטייה להפסקות נשימה בשינה (דום נשימה חסימתי), בגלל סיכון לצניחת לשון. CPAP שומרת על לחץ חיובי קבוע שמונע קריסת דרכי האוויר."
    },
    {
        question: "מתי משתמשים במסכת אוהל (Face Tent)?",
        options: [
            { text: "בשבר או כוויה בפנים — ללא מגע עם הפנים", correct: true },
            { text: "בחולה COPD — לריכוז חמצן מדויק ומבוקר בונטורי", correct: false },
            { text: "בחולה מתדרדר — לריכוז חמצן גבוה של 90-100%", correct: false },
            { text: "בחולה מונשם — להעשרת חמצן דרך הטובוס", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "מסכת אוהל (Face Tent) משמשת כשלא ניתן להרכיב מסכה רגילה על הפנים — למשל במקרה של שבר בפנים, כוויות פנים, או ניתוח פנים. המסכה יוצרת 'אוהל' מסביב לפנים ללא מגע ישיר."
    },
    {
        question: "מהי אינדיקציה לאינטובציה?",
        options: [
            { text: "כשל נשימתי, GCS ≤ 8, נתיב אוויר לא מוגן", correct: true },
            { text: "קוצר נשימה קל עם סטורציה של 93% באוויר החדר", correct: false },
            { text: "GCS ≤ 13 או חום גבוה עם בלבול וחולשה", correct: false },
            { text: "התקף אסתמה קל שאינו מגיב למנת ונטולין אחת", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "אינדיקציות לאינטובציה: כשל נשימתי (pCO₂ עולה, סטורציה יורדת למרות טיפול), חוסר יכולת לשמור על נתיב אוויר פתוח, ירידה בהכרה (GCS ≤ 8), הגנה על דרכי אוויר מפני אספירציה."
    },
    {
        question: "מה חשוב לעשות לפני ביצוע אינטובציה?",
        options: [
            { text: "חמצון מקדים להעלאת הסטורציה", correct: true },
            { text: "מתן משתן להפחתת עומס הנוזלים", correct: false },
            { text: "הורדת לחץ הדם למניעת דימום במהלך ההליך", correct: false },
            { text: "הפסקת מתן חמצן למניעת דיכוי נשימתי", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "תמיד מעלים קודם את הסטורציה (Pre-oxygenation) — חמצון מקדים באמצעות מסכה בריכוז גבוה — ורק אז מבצעים אינטובציה, כדי לא לסכן את חיי החולה בזמן ההליך."
    },
    {
        question: "מתי ניתנת מסכת Non-Rebreather עם שסתום?",
        options: [
            { text: "למטופל מתדרדר לפני אינטובציה — 90-100% חמצן", correct: true },
            { text: "לחולה COPD יציב — 24-28% חמצן מבוקר בונטורי", correct: false },
            { text: "לחולה עם שבר בפנים — חמצן ללא מגע ישיר", correct: false },
            { text: "לכל מטופל אחרי ניתוח — 40% חמצן", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "מסכת Non-Rebreather עם שסתום חד-כיווני ושקית העשרה מספקת 90-100% חמצן. ניתנת למטופל במצב מתדרדר העומד בפני אינטובציה — הריכוז הגבוה ביותר שניתן להשיג ללא הנשמה."
    },
    {
        question: "מהי תמונת הגזים של חולה COPD מחמיר?",
        options: [
            { text: "חמצת נשימתית מפוצה — pCO₂ ו-HCO₃ גבוהים", correct: true },
            { text: "אלקלוזיס נשימתי — pCO₂ נמוך, HCO₃ נמוך, pH גבוה", correct: false },
            { text: "חמצת מטבולית — HCO₃ נמוך, pCO₂ נמוך, pH נמוך", correct: false },
            { text: "אלקלוזיס מטבולי — HCO₃ גבוה, pCO₂ תקין, pH גבוה", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "חולה COPD כרוני: חמצת נשימתית כרונית — pCO₂ גבוה באופן קבוע. הכליות מפצות ע\"י עליית HCO₃ → pH קרוב לתקין. בהחמרה: pCO₂ עולה עוד, הפיצוי לא מספיק → pH יורד."
    },
    {
        question: "מהו ההבדל בתמונת הגזים בין חולה COPD מונשם לחולה אסתמה מונשם?",
        options: [
            { text: "COPD — pCO₂ גבוה כרוני ו-HCO₃ מפוצה; אסתמה — חריף ללא פיצוי", correct: true },
            { text: "COPD — pCO₂ גבוה חריף ללא פיצוי; אסתמה — pCO₂ גבוה כרוני ומפוצה", correct: false },
            { text: "COPD — חמצת מטבולית; אסתמה — אלקלוזיס מטבולי", correct: false },
            { text: "שניהם — pCO₂ נמוך עם HCO₃ גבוה ומפוצה", correct: false }
        ],
        category: "אסתמה ו-COPD (מיקוד למבחן)",
        explanation: "COPD מונשם: חמצת נשימתית כרונית — pCO₂ גבוה עם HCO₃ גבוה (פיצוי כלייתי), pH מתון. אסתמה מונשם: חמצת נשימתית חריפה — pCO₂ גבוה עם HCO₃ תקין (לא הספיק להתפתח פיצוי), pH נמוך יותר."
    },
    // ==================== תרופות סוכרת (מיקוד למבחן) ====================
    {
        question: "מהי התרופה הראשונה בקו הטיפול בסוכרת סוג 2?",
        options: [
            { text: "מטפורמין (Metformin)", correct: true },
            { text: "סולפונילאוריאה (Glibenclamide)", correct: false },
            { text: "אינסולין בזאלי (Lantus)", correct: false },
            { text: "מעכבי SGLT2 (Jardiance)", correct: false }
        ],
        category: "תרופות סוכרת (מיקוד למבחן)",
        explanation: "מטפורמין הוא קו ראשון בסוכרת סוג 2. מנגנון: מפחית ייצור גלוקוז בכבד, מגביר רגישות לאינסולין בשריר. יתרון: לא גורם להיפוגליקמיה לבד, לא מעלה משקל."
    },
    {
        question: "מתי אסור לתת מטפורמין?",
        options: [
            { text: "eGFR < 30, סביב חומר ניגוד, חמצת לקטית", correct: true },
            { text: "השמנה, יתר לחץ דם, שימוש באינסולין, גיל מעל 50", correct: false },
            { text: "היפרקלמיה, אי-ספיקת לב מפוצה, סוכרת סוג 2 חדשה", correct: false },
            { text: "אלרגיה לפניצילין, HbA1c מעל 7%, עישון פעיל", correct: false }
        ],
        category: "תרופות סוכרת (מיקוד למבחן)",
        explanation: "התוויות נגד למטפורמין: אי-ספיקת כליה (eGFR < 30 — סיכון להצטברות וחמצת לקטית), אי-ספיקת כבד חמורה, לפני/אחרי חומר ניגוד (השהייה ~48 שעות), מצבי היפוקסיה חמורים (הלם, ספסיס)."
    },
    {
        question: "מה ניתן כחלופה למטפורמין כשהוא לא מתאים למצב הקליני?",
        options: [
            { text: "סולפונילאוריאה, SGLT2, DPP-4 או אינסולין", correct: true },
            { text: "סטרואידים, חוסמי בטא או משתנים תיאזידיים", correct: false },
            { text: "פרופרנולול, הידרוכלורותיאזיד או פרדניזון", correct: false },
            { text: "אנטיביוטיקה, נוגדי קרישה או סטטינים במינון גבוה", correct: false }
        ],
        category: "תרופות סוכרת (מיקוד למבחן)",
        explanation: "חלופות למטפורמין: סולפונילאוריאה (Glibenclamide — מגרה הפרשת אינסולין, סיכון להיפוגליקמיה), DPP-4 מעכבים (Januvia), SGLT2 מעכבים (Jardiance — הגנה כלייתית ולבבית), GLP-1 אגוניסטים (Victoza), או אינסולין."
    },
    {
        question: "מהי הסכנה העיקרית של סולפונילאוריאה (Glibenclamide)?",
        options: [
            { text: "היפוגליקמיה — מגרה הפרשת אינסולין", correct: true },
            { text: "חמצת לקטית — מעכבת נשימה מיטוכונדרית", correct: false },
            { text: "זיהומי שתן — מגבירה הפרשת גלוקוז בשתן", correct: false },
            { text: "בצקות ואי-ספיקת לב — אגירת נוזלים בגוף", correct: false }
        ],
        category: "תרופות סוכרת (מיקוד למבחן)",
        explanation: "סולפונילאוריאה (Glibenclamide, Glimepiride) מגרה הפרשת אינסולין מהלבלב ללא תלות ברמת הסוכר → סיכון להיפוגליקמיה, במיוחד בקשישים ובחולי כליה."
    },
    {
        question: "מהו היתרון המיוחד של תרופות SGLT2 מעכבים (כמו Jardiance/Empagliflozin)?",
        options: [
            { text: "הגנה כלייתית ולבבית וירידה במשקל", correct: true },
            { text: "הורדת סוכר מהירה בכל ערך eGFR", correct: false },
            { text: "עלייה במשקל ושיפור התיאבון", correct: false },
            { text: "הגברת הפרשת אינסולין מהלבלב", correct: false }
        ],
        category: "תרופות סוכרת (מיקוד למבחן)",
        explanation: "SGLT2 מעכבים (Empagliflozin/Jardiance, Dapagliflozin/Forxiga) — מונעים ספיגה חוזרת של גלוקוז בכליה → סוכר יוצא בשתן. יתרונות: הגנה כלייתית ולבבית, ירידה במשקל, ל\"ד יורד. חיסרון: סיכון לזיהומי שתן ופטרת."
    },
    {
        question: "מהם יעדי שומני הדם LDL ו-HDL בחולה סוכרתי?",
        options: [
            { text: "LDL < 100; HDL > 40 בגברים, > 50 בנשים", correct: true },
            { text: "LDL < 160; HDL > 30 בגברים, > 35 בנשים", correct: false },
            { text: "LDL < 130; HDL < 40 בגברים, < 50 בנשים", correct: false },
            { text: "LDL > 100; HDL > 60 בגברים ובנשים כאחד", correct: false }
        ],
        category: "תרופות סוכרת (מיקוד למבחן)",
        explanation: "בחולה סוכרתי: LDL < 100 mg/dL (או < 70 בסיכון קרדיווסקולרי גבוה). HDL > 40 בגברים, > 50 בנשים (HDL הוא הכולסטרול 'הטוב' — ככל שגבוה יותר, טוב יותר). טריגליצרידים < 150."
    },
    {
        question: "מהו פרוטוקול השהיית מטפורמין סביב חומר ניגוד?",
        options: [
            { text: "eGFR לפני, השהיה ~48 שעות ובדיקת כליה לפני חידוש", correct: true },
            { text: "הפסקה שבוע לפני חומר הניגוד וחידוש מיידי אחרי הבדיקה", correct: false },
            { text: "הכפלת המינון ביום הבדיקה להגנה על תפקוד הכליה", correct: false },
            { text: "המשך רגיל של התרופה ובדיקת סוכר כל שעה אחרי הבדיקה", correct: false }
        ],
        category: "תרופות סוכרת (מיקוד למבחן)",
        explanation: "פרוטוקול מטפורמין וחומר ניגוד: 1) בדיקת תפקוד כליה (eGFR/קריאטינין) לפני הבדיקה. 2) השהיית מטפורמין סביב הבדיקה (~48 שעות אחרי חומר הניגוד). 3) חידוש רק לאחר וידוא תפקוד כליה תקין. 4) הידרציה (מתן נוזלים) להגנה על הכליה."
    },
    // ==================== תיקון נתרן ו-ODS ====================
    {
        question: "מהו פרוטוקול הניטור בתיקון היפונתרמיה למניעת ODS?",
        options: [
            { text: "סימנים חיוניים, נתרן תכוף ואישונים כל שעתיים", correct: true },
            { text: "ניטור סוכר כל שעה ומעקב משקל יומי בבוקר", correct: false },
            { text: "בדיקת נתרן פעם ביממה ומדידת תפוקת שתן", correct: false },
            { text: "ניטור אשלגן כל 6 שעות ו-ECG רציף לאורך היממה", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "בתיקון היפונתרמיה: 1) קצב עלייה מבוקר — לא יותר מ-8-10 mEq/L ביממה. 2) מעקב על סימנים חיוניים. 3) ניטור נתרן תכוף (כל 2-4 שעות). 4) בדיקת אישונים כל שעתיים לזיהוי סימנים נוירולוגיים מוקדמים של ODS."
    },
    {
        question: "מהם הסימנים הנוירולוגיים של ODS (Osmotic Demyelination Syndrome)?",
        options: [
            { text: "דיסארתריה, דיספגיה, שיתוק וירידה בהכרה", correct: true },
            { text: "כאב ראש, הקאות ובצקת פטמת עצב הראייה", correct: false },
            { text: "נוקשות עורף, חום גבוה ורגישות קשה לאור", correct: false },
            { text: "רעד עדין, טכיקרדיה, הזעה מרובה ועצבנות", correct: false }
        ],
        category: "הערכה סיעודית",
        explanation: "ODS (תסמונת דמילינציה אוסמוטית / Central Pontine Myelinolysis) — נזק מוחי מתיקון מהיר מדי של נתרן. סימנים: קשיי דיבור (דיסארתריה), קשיי בליעה (דיספגיה), שיתוק, שינויים באישונים, ירידה בהכרה — נזק בלתי הפיך."
    },
    // ==================== אי-ספיקת כליות — זיהוי לפי נתרן ====================
    {
        question: "כיצד מזהים AKI טרום-כלייתי (Pre-renal) לפי נתרן בשתן?",
        options: [
            { text: "נתרן בשתן < 20 ו-FENa < 1%", correct: true },
            { text: "נתרן בשתן > 40 mEq/L ו-FENa > 2%", correct: false },
            { text: "נתרן בשתן > 40 mEq/L ו-FENa < 1%", correct: false },
            { text: "נתרן בשתן 20-40 ו-FENa > 2%", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "ב-Pre-renal AKI הכליה תקינה אך 'מורעבת' מדם → היא שומרת על נתרן ומים (ספיגה חוזרת מקסימלית). לכן: נתרן בשתן נמוך (< 20 mEq/L), FENa < 1%, אוסמולריות שתן גבוהה, שתן מרוכז."
    },
    {
        question: "כיצד מזהים AKI תוך-כלייתי (Intra-renal / ATN) לפי נתרן בשתן?",
        options: [
            { text: "נתרן בשתן > 40 mEq/L ו-FENa > 2%", correct: true },
            { text: "נתרן בשתן < 20 mEq/L ו-FENa < 1% (שתן מרוכז)", correct: false },
            { text: "נתרן בשתן 20-40 mEq/L ו-FENa < 1%", correct: false },
            { text: "נתרן בשתן תקין ו-FENa < 1%", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "ב-Intra-renal AKI (ATN) הכליה עצמה פגועה → לא מצליחה לספוג נתרן חזרה. לכן: נתרן בשתן גבוה (> 40 mEq/L), FENa > 2%, אוסמולריות שתן נמוכה, שתן מדולל."
    },
    {
        question: "מהו FENa ומה הוא מרמז?",
        options: [
            { text: "אחוז הנתרן המופרש — מבדיל Pre-renal מ-ATN", correct: true },
            { text: "ריכוז הנתרן בדם — מבחין בין SIADH ל-Diabetes Insipidus", correct: false },
            { text: "אחוז הנתרן שנספג — מעריך את קצב ה-GFR", correct: false },
            { text: "יחס BUN לקריאטינין — מעריך את מידת ההתייבשות", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "FENa (Fractional Excretion of Sodium) — אחוז הנתרן שהכליה מפרישה מתוך מה שמסונן. FENa < 1% = Pre-renal (הכליה שומרת נתרן). FENa > 2% = Intra-renal/ATN (הכליה לא יכולה לספוג). FENa הוא הכלי המעבדתי המרכזי להבחנה."
    },
    {
        question: "כיצד מאבחנים AKI בתר-כלייתי (Post-renal)?",
        options: [
            { text: "אולטרסאונד — הידרונפרוזיס", correct: true },
            { text: "FENa > 2% ונתרן בשתן גבוה", correct: false },
            { text: "יחס BUN/קריאטינין מעל 20", correct: false },
            { text: "גלילים גרנולריים (Muddy brown casts) בשתן", correct: false }
        ],
        category: "אי-ספיקת כליות",
        explanation: "AKI בתר-כלייתי (Post-renal) — חסימה ביציאת השתן (אבנים, ערמונית מוגדלת, גידול). אבחנה: אולטרסאונד המראה הידרונפרוזיס (הרחבת אגן הכליה). נתרן בשתן משתנה ולא אבחנתי בשלב זה."
    },
    // ==================== לבלב ====================
    {
        question: "מהם ממצאי המעבדה האופייניים לדלקת לבלב חריפה (פנקראטיטיס)?",
        options: [
            { text: "עמילאז וליפאז גבוהים — ליפאז ספציפי יותר", correct: true },
            { text: "עמילאז וליפאז נמוכים — עמילאז ספציפי יותר", correct: false },
            { text: "ALT ו-AST גבוהים — ALT ספציפי יותר", correct: false },
            { text: "טרופונין ו-CK גבוהים — CK-MB ספציפי יותר", correct: false }
        ],
        category: "לבלב (מיקוד למבחן)",
        explanation: "בפנקראטיטיס חריפה: עמילאז (Amylase) ↑ וליפאז (Lipase) ↑ — ליפאז ספציפי יותר ללבלב ונשאר מוגבר זמן רב יותר. בנוסף: WBC ↑, CRP ↑, לעיתים עלייה בבילירובין ובאנזימי כבד (אם הסיבה היא אבני מרה)."
    },
    {
        question: "מהם שני הגורמים השכיחים ביותר לפנקראטיטיס חריפה?",
        options: [
            { text: "אבני מרה ואלכוהול", correct: true },
            { text: "סוכרת ויתר לחץ דם", correct: false },
            { text: "זיהום ויראלי ותרופות", correct: false },
            { text: "עישון ושמנות", correct: false }
        ],
        category: "לבלב (מיקוד למבחן)",
        explanation: "שני הגורמים השכיחים ביותר לפנקראטיטיס חריפה: 1) אבני מרה (Gallstones) — חסימת צינור המרה-לבלב. 2) אלכוהול — פגיעה ישירה ברקמת הלבלב. יחד אחראיים ל-~80% מהמקרים."
    },
    {
        question: "מהי הפרעת האלקטרוליטים האופיינית בפנקראטיטיס חריפה?",
        options: [
            { text: "היפוקלצמיה — סידן נקשר לשומן נמקי", correct: true },
            { text: "היפרקלצמיה — שחרור סידן מרקמת הלבלב", correct: false },
            { text: "היפרנתרמיה — איבוד מים בהקאות", correct: false },
            { text: "היפרקלמיה — פירוק תאי הלבלב", correct: false }
        ],
        category: "לבלב (מיקוד למבחן)",
        explanation: "בפנקראטיטיס חריפה: היפוקלצמיה — סידן נקשר לרקמת שומן נמקית (saponification/סיבון סידן). זהו סימן מאיים לחומרה. מופיעה גם היפומגנזמיה."
    },
    {
        question: "מהם הסימנים הקליניים של פנקראטיטיס חריפה?",
        options: [
            { text: "כאב אפיגסטרי מוקרן לגב, הקאות וחום", correct: true },
            { text: "כאב ברביע ימני תחתון, חום ושלשולים", correct: false },
            { text: "כאב רטרוסטרנלי מוקרן ליד שמאל והזעה", correct: false },
            { text: "צהבת ללא כאב, גרד ושתן כהה", correct: false }
        ],
        category: "לבלב (מיקוד למבחן)",
        explanation: "פנקראטיטיס חריפה: כאב אפיגסטרי (בטן עליונה) חד מוקרן לגב, מחמיר בשכיבה ומוקל בישיבה קדימה. בחילות והקאות, הגנת בטן, חום. סימנים חמורים: סימן Cullen (כחלון סביב הטבור) וסימן Grey Turner (כחלון באגפי הבטן) — מעידים על דימום רטרופריטוניאלי."
    },
    {
        question: "מהם סימן Cullen וסימן Grey Turner ומה הם מרמזים?",
        options: [
            { text: "כחלון סביב הטבור ובאגפים — דימום רטרופריטוניאלי", correct: true },
            { text: "כחלון סביב העיניים ומאחורי האוזן — שבר בבסיס הגולגולת", correct: false },
            { text: "רגישות בנקודת McBurney — דלקת התוספתן", correct: false },
            { text: "כחלון בכפות הרגליים — אי-ספיקה עורקית", correct: false }
        ],
        category: "לבלב (מיקוד למבחן)",
        explanation: "סימן Cullen — כחלון (ecchymosis) סביב הטבור. סימן Grey Turner — כחלון באגפי הבטן (צדדים). שניהם מרמזים על דימום רטרופריטוניאלי ומעידים על פנקראטיטיס נמקית חמורה — פרוגנוזה גרועה."
    },
    {
        question: "מהו הטיפול הראשוני בפנקראטיטיס חריפה?",
        options: [
            { text: "צום, נוזלים IV, שיכוך כאב וניטור סידן", correct: true },
            { text: "האכלה מוקדמת, הגבלת נוזלים ומתן משתנים", correct: false },
            { text: "ניתוח דחוף להסרת הרקמה הנמקית", correct: false },
            { text: "אנטיביוטיקה רחבת טווח וסטרואידים IV מיד", correct: false }
        ],
        category: "לבלב (מיקוד למבחן)",
        explanation: "טיפול בפנקראטיטיס חריפה: 1) צום (NPO — מנוחה ללבלב). 2) נוזלים IV אגרסיביים. 3) שיכוך כאב (להימנע ממורפין — עלול לגרום לכווץ סוגר Oddi). 4) ניטור ותיקון אלקטרוליטים — במיוחד סידן. 5) אנטיביוטיקה רק בחשד לנמק מזוהם."
    },
    // ==================== דיאליזה חירום (מיקוד למבחן) ====================
    {
        question: "מהן האינדיקציות לדיאליזה חירום? (מנמוניק AEIOU)",
        options: [
            { text: "חמצת, אלקטרוליטים, הרעלה, עומס נוזלים, אורמיה", correct: true },
            { text: "אנמיה, אלקלוזיס, זיהום, אוליגוריה, אורטיקריה", correct: false },
            { text: "חמצת, היפוקלמיה, זיהום, התייבשות, אנמיה", correct: false },
            { text: "אלקלוזיס, אלקטרוליטים, איסכמיה, אוליגוריה, אוסטאופורוזיס", correct: false }
        ],
        category: "דיאליזה חירום (מיקוד למבחן)",
        explanation: "AEIOU — A: Acidosis (חמצת pH < 7.2 עמידה לטיפול), E: Electrolytes (היפרקלמיה > 6.5 mEq/L או עם שינויי ECG), I: Intoxication (הרעלה מליתיום, אתילן גליקול, מתנול), O: Overload (עומס נוזלים ובצקת ריאות עמידים למשתנים), U: Uremia (אורמיה עם תסמינים — אנצפלופתיה, פריקרדיטיס, דימומים)."
    },
    {
        question: "באיזה pH מהווה חמצת אינדיקציה לדיאליזה חירום?",
        options: [
            { text: "pH < 7.2 שלא מגיב לביקרבונט", correct: true },
            { text: "pH < 7.35 בכל חולה עם AKI חריף", correct: false },
            { text: "pH < 7.45 עם HCO₃ נמוך מהתקין", correct: false },
            { text: "pH > 7.5 שלא מגיב לטיפול תרופתי", correct: false }
        ],
        category: "דיאליזה חירום (מיקוד למבחן)",
        explanation: "חמצת חמורה (pH < 7.2) שעמידה לטיפול בביקרבונט, או מצב בו לא ניתן לתת ביקרבונט (עומס נוזלים) — אינדיקציה לדיאליזה חירום."
    },
    {
        question: "באיזו רמת אשלגן מהווה היפרקלמיה אינדיקציה לדיאליזה חירום?",
        options: [
            { text: "K > 6.5 mEq/L, או פחות עם שינויי ECG", correct: true },
            { text: "K > 5.0 mEq/L, גם ללא שינויי ECG", correct: false },
            { text: "K > 4.5 mEq/L בכל חולה CKD מתקדם", correct: false },
            { text: "K > 8.0 mEq/L, רק לאחר דום לב", correct: false }
        ],
        category: "דיאליזה חירום (מיקוד למבחן)",
        explanation: "היפרקלמיה > 6.5 mEq/L שלא מגיבה לטיפול תרופתי (סלבוטמול, אינסולין+גלוקוז, קיילקסלט), או רמות נמוכות יותר עם שינויי ECG (גלי T שפודיים, QRS רחב) — אינדיקציה לדיאליזה חירום."
    },
    {
        question: "אילו הרעלות מהוות אינדיקציה לדיאליזה חירום?",
        options: [
            { text: "ליתיום, אתילן גליקול, מתנול, סליצילטים", correct: true },
            { text: "פרצטמול, דיגוקסין, חוסמי בטא, תכשירי ברזל", correct: false },
            { text: "אופיאטים, בנזודיאזפינים, טריציקליים, SSRI", correct: false },
            { text: "ורפרין, אמיודרון, קלוזפין, הלופרידול", correct: false }
        ],
        category: "דיאליזה חירום (מיקוד למבחן)",
        explanation: "הרעלות המחייבות דיאליזה: ליתיום (תרופה פסיכיאטרית), אתילן גליקול (נוגד קפיאה — גורם חמצת ואי-ספיקת כליה), מתנול (חמצת וסמיות), סליצילטים במינון גבוה. דיאליזה מסירה את הרעל ישירות מהדם."
    },
    {
        question: "מהם תסמיני אורמיה המחייבים דיאליזה?",
        options: [
            { text: "אנצפלופתיה, פריקרדיטיס או דימום אורמי", correct: true },
            { text: "עייפות קלה ועלייה מתונה בקריאטינין", correct: false },
            { text: "כאב ראש, גרד קל וירידה בתיאבון", correct: false },
            { text: "יתר לחץ דם מאוזן ובצקת קלה בקרסוליים", correct: false }
        ],
        category: "דיאליזה חירום (מיקוד למבחן)",
        explanation: "אורמיה (הצטברות פסולת חנקנית) עם תסמינים חמורים: אנצפלופתיה (בלבול, עוויתות, תרדמת), פריקרדיטיס (חיכוך פריקרדיאלי — סכנת טמפונדה), דימומים (הפרעה בתפקוד טסיות), בחילות והקאות עמידות — מחייבים דיאליזה."
    },
    // ==================== סוגי אינסולין (מיקוד למבחן) ====================
    {
        question: "מהו סוג האינסולין היחיד שניתן לתת IV?",
        options: [
            { text: "אינסולין Regular — קצר טווח", correct: true },
            { text: "אינסולין NPH — בינוני טווח", correct: false },
            { text: "אינסולין Lantus — ארוך טווח", correct: false },
            { text: "אינסולין Humalog — מהיר טווח", correct: false }
        ],
        category: "סוגי אינסולין (מיקוד למבחן)",
        explanation: "אינסולין רגולר (Regular) הוא האינסולין היחיד שניתן IV. משמש בטפטוף IV רציף בטיפול ב-DKA. התחלת פעולה: ~30 דקות, שיא: ~2 שעות, משך: ~8 שעות."
    },
    {
        question: "מהם סוגי האינסולין מהיר הפעולה (Rapid-Acting)?",
        options: [
            { text: "Humalog, Novolog — התחלה: 15 דקות", correct: true },
            { text: "Humulin R, Novolin R — התחלה: 30 דקות", correct: false },
            { text: "Humulin N, Novolin N — התחלה: שעתיים", correct: false },
            { text: "Lantus, Levemir, Tresiba — ללא שיא", correct: false }
        ],
        category: "סוגי אינסולין (מיקוד למבחן)",
        explanation: "אינסולין מהיר (Rapid-Acting): Humalog (Lispro), Novolog (Aspart), Apidra (Glulisine). התחלה: ~15 דקות, שיא: ~1 שעה, משך: ~3 שעות. ניתן ממש לפני הארוחה. טיפ: 'חם-ל' = חומלוג-ליספרו, 'נובו-א' = נובולוג-אספרט."
    },
    {
        question: "מהם המאפיינים של אינסולין NPH (בינוני טווח)?",
        options: [
            { text: "התחלה ~2 שעות, שיא ~8 שעות, עכור", correct: true },
            { text: "התחלה 15 דקות, שיא שעה, שקוף, ניתן IV", correct: false },
            { text: "התחלה ~2 שעות, ללא שיא, שקוף, אין לערבב", correct: false },
            { text: "התחלה 30 דקות, שיא ~2 שעות, שקוף, ניתן IV", correct: false }
        ],
        category: "סוגי אינסולין (מיקוד למבחן)",
        explanation: "NPH (Humulin N / Novolin N) — אינסולין בינוני טווח. התחלה: ~2 שעות, שיא: ~8 שעות (סיכון גבוה להיפוגליקמיה בשיא!), משך: ~16 שעות. עכור — יש לגלגל בין כפות הידיים (לא לנער). ניתן לערבב עם Regular — שואבים קודם Regular ('שקוף לפני עכור')."
    },
    {
        question: "מהם המאפיינים של אינסולין ארוך טווח (Long-Acting)?",
        options: [
            { text: "Lantus — ללא שיא, משך ~24 שעות, אין לערבב", correct: true },
            { text: "NPH — שיא ~8 שעות, משך ~16 שעות, תמיסה עכורה", correct: false },
            { text: "Regular — שיא ~2 שעות, ניתן IV", correct: false },
            { text: "Humalog — שיא אחרי שעה, ניתן ממש לפני הארוחה", correct: false }
        ],
        category: "סוגי אינסולין (מיקוד למבחן)",
        explanation: "אינסולין ארוך טווח: Lantus (Glargine), Levemir (Detemir), Tresiba (Degludec). התחלה: ~2 שעות, ללא שיא (פעולה אחידה), משך: ~24 שעות. יתרון: סיכון נמוך יותר להיפוגליקמיה. חשוב: אסור לערבב עם אינסולינים אחרים!"
    },
    {
        question: "מהו הכלל 'שקוף לפני עכור' (Clear before Cloudy) בהכנת אינסולין?",
        options: [
            { text: "שואבים קודם Regular השקוף ואז NPH העכור", correct: true },
            { text: "שואבים קודם NPH העכור ואז Regular השקוף", correct: false },
            { text: "שואבים קודם Lantus השקוף ואז NPH העכור", correct: false },
            { text: "בודקים שהתמיסה שקופה ופוסלים בקבוקון עכור", correct: false }
        ],
        category: "סוגי אינסולין (מיקוד למבחן)",
        explanation: "בערבוב Regular (שקוף) + NPH (עכור): 1) מזריקים אוויר ל-NPH, 2) מזריקים אוויר ל-Regular, 3) שואבים קודם Regular (שקוף — כדי לא לזהם אותו), 4) שואבים NPH (עכור). 'Clear before Cloudy' = R לפני N."
    },
    {
        question: "מתי הסיכון הגבוה ביותר להיפוגליקמיה?",
        options: [
            { text: "בזמן שיא הפעולה של האינסולין", correct: true },
            { text: "מיד בתחילת הפעולה של האינסולין", correct: false },
            { text: "לקראת סוף משך הפעולה של האינסולין", correct: false },
            { text: "בלילה, ללא קשר לסוג האינסולין", correct: false }
        ],
        category: "סוגי אינסולין (מיקוד למבחן)",
        explanation: "היפוגליקמיה מתרחשת בסבירות הגבוהה ביותר בזמן השיא (Peak) — כשהאינסולין בפעילות מקסימלית. Rapid: שיא ~1 שעה, Regular: שיא ~2 שעות, NPH: שיא ~8 שעות, Long-acting: ללא שיא (סיכון נמוך יותר). חשוב שהחולה יאכל בזמן!"
    },
    // ==================== DKA ו-HHS (מיקוד למבחן) ====================
    {
        question: "מהי התמונה הקלינית של DKA?",
        options: [
            { text: "נשימות קוסמאול, ריח פירותי והתייבשות", correct: true },
            { text: "נשימות שטחיות, עור חם ולח, רעד והזעה", correct: false },
            { text: "ברדיקרדיה, יתר לחץ דם ובצקות", correct: false },
            { text: "נשימת Cheyne-Stokes, עלייה במשקל ובצקות", correct: false }
        ],
        category: "DKA ו-HHS (מיקוד למבחן)",
        explanation: "DKA — נשימות קוסמאול (עמוקות ומהירות — פיצוי על החמצת), ריח פירותי/אצטוני מהפה (קטונים), התייבשות קשה (מאוסמוטי דיורזיס), כאב בטן, בחילות והקאות, שינויים בהכרה (מבלבול עד תרדמת)."
    },
    {
        question: "מהם ערכי המעבדה האופייניים ל-DKA?",
        options: [
            { text: "סוכר > 250, pH < 7.35, HCO₃ < 18, קטונים חיוביים", correct: true },
            { text: "סוכר > 600, pH > 7.30, HCO₃ > 18, קטונים שליליים", correct: false },
            { text: "סוכר < 70, pH > 7.45, HCO₃ תקין, קטונים שליליים", correct: false },
            { text: "סוכר > 250, pH > 7.45, HCO₃ > 30, קטונים שליליים", correct: false }
        ],
        category: "DKA ו-HHS (מיקוד למבחן)",
        explanation: "DKA: גלוקוז > 250 mg/dL (בד\"כ 400-600), pH < 7.35 (חמצת), HCO₃ < 18 mEq/L, קטונים חיוביים (בדם ובשתן), Anion Gap מוגבר (> 12). בנוסף: BUN/Cr מוגברים (התייבשות), K+ מוגבר בתחילה (יוצא מתאים בחמצת) אך מאגרי K+ מדולדלים."
    },
    {
        question: "מהו סדר הטיפול ב-DKA?",
        options: [
            { text: "נוזלים IV → בדיקת K+ → אינסולין Regular IV", correct: true },
            { text: "אינסולין Regular בבולוס → נוזלים IV → בדיקת K+", correct: false },
            { text: "ביקרבונט IV → אינסולין NPH תת-עורי → נוזלים", correct: false },
            { text: "בדיקת K+ → אינסולין Lantus → נוזלים פומיים", correct: false }
        ],
        category: "DKA ו-HHS (מיקוד למבחן)",
        explanation: "טיפול ב-DKA: 1) נוזלים IV — NaCl 0.9% (החזרת נפח, תיקון התייבשות). 2) בדיקת K+ — אם K < 3.3 חובה לתקן לפני מתן אינסולין! 3) אינסולין Regular בטפטוף IV רציף (האינסולין היחיד שניתן IV). 4) ניטור סוכר כל שעה, אלקטרוליטים כל 2-4 שעות."
    },
    {
        question: "מדוע חשוב לבדוק אשלגן לפני מתן אינסולין ב-DKA?",
        options: [
            { text: "אינסולין מכניס K+ לתאים ועלול לגרום להיפוקלמיה", correct: true },
            { text: "אינסולין מוציא K+ מהתאים וגורם להיפרקלמיה", correct: false },
            { text: "אינסולין מגביר הפרשת K+ בשתן וגורם להתייבשות", correct: false },
            { text: "החמצת מורידה K+ בדם ואינסולין מתקן זאת מיד", correct: false }
        ],
        category: "DKA ו-HHS (מיקוד למבחן)",
        explanation: "ב-DKA, K+ בדם מוגבר (יוצא מתאים בחמצת) אך מאגרי K+ הכלליים מדולדלים. אינסולין מכניס K+ חזרה לתאים → ירידה חדה ב-K+ בדם → היפוקלמיה (סכנת הפרעת קצב). לכן: אם K < 3.3 — חובה לתקן K+ לפני מתן אינסולין!"
    },
    {
        question: "מהו ההבדל בין DKA ל-HHS (Hyperosmolar Hyperglycemic State)?",
        options: [
            { text: "DKA — קטונים וחמצת; HHS — סוכר > 600 ללא קטונים", correct: true },
            { text: "DKA — ללא קטונים; HHS — קטונים וחמצת מטבולית קשה", correct: false },
            { text: "DKA — סוכר > 600; HHS — סוכר 250-400 עם קטונים", correct: false },
            { text: "DKA — ללא התייבשות; HHS — התייבשות קשה וחמצת קטוטית", correct: false }
        ],
        category: "DKA ו-HHS (מיקוד למבחן)",
        explanation: "DKA: סוכרת סוג 1 (גם 2), סוכר 250-600, קטונים חיוביים, חמצת (pH < 7.35), נשימות קוסמאול, ריח פירותי. HHS: סוכרת סוג 2, סוכר > 600 (לעיתים > 1000!), ללא קטונים, ללא חמצת, אוסמולריות > 320, התייבשות חמורה מאוד, שינויים נוירולוגיים בולטים."
    },
    // ==================== פילונפריטיס וציסטיטיס (מיקוד למבחן) ====================
    {
        question: "מה ההבדל בין ציסטיטיס (דלקת שלפוחית) לפילונפריטיס (דלקת כליה)?",
        options: [
            { text: "ציסטיטיס — ללא חום; פילונפריטיס — חום וכאב מותני", correct: true },
            { text: "ציסטיטיס — חום וכאב מותני; פילונפריטיס — ללא חום", correct: false },
            { text: "ציסטיטיס — כאב מותני; פילונפריטיס — דיזוריה ללא חום", correct: false },
            { text: "ציסטיטיס — המטוריה; פילונפריטיס — שתן תקין ללא חום", correct: false }
        ],
        category: "פילונפריטיס וציסטיטיס (מיקוד למבחן)",
        explanation: "ציסטיטיס (UTI תחתון): דיזוריה, תכיפות, דחיפות, ללא חום, ללא כאב מותני. פילונפריטיס (UTI עליון): חום גבוה (> 39°C), כאב מותני/CVA tenderness, צמרמורות, בחילות, בנוסף לתסמיני ציסטיטיס."
    },
    {
        question: "מה נראה בסטיק שתן (Dipstick) בזיהום דרכי שתן?",
        options: [
            { text: "Leukocyte Esterase וניטריטים חיוביים", correct: true },
            { text: "גלוקוז חיובי וקטונים חיוביים בשתן", correct: false },
            { text: "בילירובין ואורובילינוגן חיוביים בשתן", correct: false },
            { text: "חלבון חיובי ומשקל סגולי נמוך במיוחד", correct: false }
        ],
        category: "פילונפריטיס וציסטיטיס (מיקוד למבחן)",
        explanation: "סטיק שתן ב-UTI: Leukocyte Esterase חיובי (מרמז על נוכחות WBC — דלקת), ניטריטים חיובי (חיידקים גרם-שליליים הופכים ניטראט לניטריט), דם חיובי (המטוריה). ניטריטים שלילי לא שולל UTI (לא כל החיידקים מפרקים ניטראט)."
    },
    {
        question: "מה ההבדל בממצאי המעבדה בין ציסטיטיס לפילונפריטיס?",
        options: [
            { text: "פילונפריטיס — WBC casts; ציסטיטיס — ללא גלילים", correct: true },
            { text: "ציסטיטיס — WBC casts; פילונפריטיס — ללא גלילים", correct: false },
            { text: "פילונפריטיס — RBC casts בשתן; ציסטיטיס — WBC casts", correct: false },
            { text: "פילונפריטיס — ללא WBC בשתן; ציסטיטיס — ניטריטים", correct: false }
        ],
        category: "פילונפריטיס וציסטיטיס (מיקוד למבחן)",
        explanation: "ממצאים ייחודיים לפילונפריטיס: WBC casts (גלילי לויקוציטים) — מעידים על מעורבות כלייתית (הגלילים נוצרים בטובולי הכליה). בנוסף: WBC מוגבר בדם, CRP מוגבר, תרבית דם חיובית (בקטרמיה). בציסטיטיס: WBC בשתן ללא גלילים, ספירת דם בד\"כ תקינה."
    },
    {
        question: "מהו הגורם השכיח ביותר לזיהום בדרכי שתן?",
        options: [
            { text: "E. coli", correct: true },
            { text: "Staphylococcus aureus", correct: false },
            { text: "Pseudomonas aeruginosa", correct: false },
            { text: "Candida albicans", correct: false }
        ],
        category: "פילונפריטיס וציסטיטיס (מיקוד למבחן)",
        explanation: "E. coli (Escherichia coli) הוא הגורם ל-~80% מזיהומי דרכי השתן הלא-מסובכים. חיידק גרם-שלילי ממערכת העיכול, מגיע לשלפוחית בעיקר דרך השופכה. גורמים נוספים: Klebsiella, Proteus, Enterococcus."
    },
    // ==================== מחלת כליה כרונית (מיקוד למבחן) ====================
    {
        question: "מהם שלבי מחלת כליה כרונית (CKD) לפי eGFR?",
        options: [
            { text: "שלב 1: >90, שלב 3: 30-59, שלב 5: <15", correct: true },
            { text: "שלב 1: <15, שלב 3: 30-59, שלב 5: >90", correct: false },
            { text: "שלב 1: >60, שלב 3: 15-29, שלב 5: <5", correct: false },
            { text: "שלב 1: >120, שלב 3: 45-90, שלב 5: <30", correct: false }
        ],
        category: "מחלת כליה כרונית (מיקוד למבחן)",
        explanation: "CKD stages לפי eGFR (mL/min): שלב 1 (>90 — נזק כלייתי עם GFR תקין), שלב 2 (60-89 — ירידה קלה), שלב 3a/3b (30-59 — ירידה בינונית), שלב 4 (15-29 — ירידה חמורה, הכנה לדיאליזה), שלב 5 (<15 — מחלה סופנית, דיאליזה/השתלה)."
    },
    {
        question: "מהם הסיבוכים העיקריים של CKD?",
        options: [
            { text: "אנמיה, היפרקלמיה, חמצת מטבולית, היפרפוספטמיה", correct: true },
            { text: "פוליציטמיה, היפוקלמיה, אלקלוזיס מטבולי, היפופוספטמיה", correct: false },
            { text: "אנמיה, היפוקלמיה, אלקלוזיס מטבולי, היפרקלצמיה", correct: false },
            { text: "פוליציטמיה, היפרקלמיה, היפוטנזיה, היפופוספטמיה", correct: false }
        ],
        category: "מחלת כליה כרונית (מיקוד למבחן)",
        explanation: "סיבוכי CKD: 1) אנמיה (ירידה ב-EPO), 2) היפרקלמיה (הכליה לא מפרישה K+), 3) חמצת מטבולית (הכליה לא מפרישה חומצות), 4) היפוקלצמיה + היפרפוספטמיה (הפרעה בוויטמין D → מחלת עצמות כלייתית), 5) יתר לחץ דם (עומס נוזלים), 6) אורמיה."
    },
    {
        question: "מדוע מתפתחת אנמיה ב-CKD?",
        options: [
            { text: "ירידה בייצור EPO בכליות", correct: true },
            { text: "חוסר ויטמין B12 עקב ירידה בספיגה", correct: false },
            { text: "דימום כרוני ממערכת העיכול", correct: false },
            { text: "עודף EPO שמדכא את מח העצם", correct: false }
        ],
        category: "מחלת כליה כרונית (מיקוד למבחן)",
        explanation: "הכליות מייצרות EPO (אריתרופויאטין) — הורמון המגרה ייצור כדוריות דם אדומות במח העצם. ב-CKD הכליות פגועות → ירידה ב-EPO → אנמיה. טיפול: EPO סינתטי (Epoetin alfa / Darbepoetin). יעד המוגלובין: 10-11 g/dL (לא לתקן מלא!)."
    },
    {
        question: "מהו הקשר בין סידן, זרחן, וויטמין D ב-CKD?",
        options: [
            { text: "ויטמין D לא מופעל → Ca נמוך + P גבוה → מחלת עצמות", correct: true },
            { text: "ויטמין D מופעל ביתר → Ca גבוה + P נמוך → אבנים", correct: false },
            { text: "זרחן מופרש ביתר → Ca גבוה + P נמוך → הסתיידויות", correct: false },
            { text: "PTH יורד → Ca נמוך + P נמוך → אוסטאופורוזיס", correct: false }
        ],
        category: "מחלת כליה כרונית (מיקוד למבחן)",
        explanation: "ב-CKD: 1) הכליה לא מפעילה ויטמין D (ל-1,25-dihydroxy). 2) ספיגת סידן במעי יורדת → היפוקלצמיה. 3) הכליה לא מפרישה זרחן → היפרפוספטמיה. 4) PTH עולה (היפרפאראתירואידיזם משני). 5) תוצאה: Renal Osteodystrophy — מחלת עצמות כלייתית."
    },
    // ==================== בלוטת התריס (מיקוד למבחן) ====================
    {
        question: "מהם הסימנים הקליניים של היפרתירואידיזם?",
        options: [
            { text: "טכיקרדיה, ירידה במשקל, חוסר סבילות לחום ורעד", correct: true },
            { text: "ברדיקרדיה, עלייה במשקל, רגישות לקור ועייפות רבה", correct: false },
            { text: "טכיקרדיה, עלייה במשקל, רגישות לקור ועצירות קשה", correct: false },
            { text: "ברדיקרדיה, ירידה במשקל, הזעה ובצקת פנים", correct: false }
        ],
        category: "בלוטת התריס (מיקוד למבחן)",
        explanation: "היפרתירואידיזם — עודף הורמוני תריס. סימנים: טכיקרדיה, ירידה במשקל למרות תיאבון, חוסר סבילות לחום, הזעה, רעד, עצבנות, שלשולים, אקסופתלמוס (בליטת עיניים — ב-Graves'), גויטר (זפק). מעבדה: TSH נמוך, T3/T4 גבוהים."
    },
    {
        question: "מהם הסימנים הקליניים של היפותירואידיזם?",
        options: [
            { text: "ברדיקרדיה, עלייה במשקל, רגישות לקור ועצירות", correct: true },
            { text: "טכיקרדיה, ירידה במשקל, חוסר סבילות לחום ושלשולים", correct: false },
            { text: "ברדיקרדיה, ירידה במשקל, הזעה ורעד", correct: false },
            { text: "טכיקרדיה, עלייה במשקל, אקסופתלמוס ושלשולים", correct: false }
        ],
        category: "בלוטת התריס (מיקוד למבחן)",
        explanation: "היפותירואידיזם — חוסר הורמוני תריס. סימנים: ברדיקרדיה, עלייה במשקל, עייפות, רגישות לקור, עצירות, עור יבש, שיער דליל, בצקת פנים (מיקסדמה), דיכאון, חולשת שרירים. מעבדה: TSH גבוה, T3/T4 נמוכים."
    },
    {
        question: "מהו משבר תירוטוקסי (Thyroid Storm) ומה הטיפול?",
        options: [
            { text: "החמרת היפרתירואידיזם — חום וטכיקרדיה; PTU, יוד וחוסמי בטא", correct: true },
            { text: "החמרת היפותירואידיזם — היפותרמיה; Levothyroxine IV וחימום", correct: false },
            { text: "החמרת היפרתירואידיזם — חום וטכיקרדיה; Levothyroxine ואספירין", correct: false },
            { text: "תגובה אלרגית ל-PTU — פריחה וחום; אנטיהיסטמינים", correct: false }
        ],
        category: "בלוטת התריס (מיקוד למבחן)",
        explanation: "Thyroid Storm — מצב חירום מסכן חיים. חום גבוה מאוד (> 40°C), טכיקרדיה > 140, ל\"ד גבוה → קולאפס, בלבול עד תרדמת. טיפול: 1) PTU/Methimazole (מעכב ייצור הורמון), 2) יוד (מעכב שחרור), 3) חוסמי בטא (Propranolol — שולט בטכיקרדיה), 4) סטרואידים, 5) קירור."
    },
    {
        question: "מהי תרדמת מיקסדמה (Myxedema Coma) ומה הטיפול?",
        options: [
            { text: "החמרת היפותירואידיזם — היפותרמיה; Levothyroxine IV", correct: true },
            { text: "החמרת היפרתירואידיזם — חום וטכיקרדיה; PTU וחוסמי בטא", correct: false },
            { text: "החמרת היפותירואידיזם — היפותרמיה; חימום מהיר ו-PTU", correct: false },
            { text: "דלקת חיידקית בבלוטה — חום ורגישות; אנטיביוטיקה IV", correct: false }
        ],
        category: "בלוטת התריס (מיקוד למבחן)",
        explanation: "Myxedema Coma — מצב חירום מסכן חיים מהיפותירואידיזם חמור. היפותרמיה (T < 35°C), ברדיקרדיה, היפוטנזיה, ירידה בהכרה/תרדמת, היפוגליקמיה, היפונתרמיה. טיפול: Levothyroxine IV בולוס, חימום הדרגתי (לא מהיר — סכנת הפרעת קצב), סטרואידים IV, תמיכה נשימתית."
    },
    {
        question: "מהי התרופה העיקרית לטיפול בהיפותירואידיזם?",
        options: [
            { text: "Levothyroxine — T4 סינתטי, על קיבה ריקה", correct: true },
            { text: "PTU — מעכב ייצור הורמון, נלקח עם הארוחה", correct: false },
            { text: "Methimazole — מעכב ייצור T4, נלקח בערב", correct: false },
            { text: "Propranolol — חוסם בטא, נלקח לפני השינה", correct: false }
        ],
        category: "בלוטת התריס (מיקוד למבחן)",
        explanation: "Levothyroxine (T4 סינתטי) — קו ראשון בהיפותירואידיזם. ניתן בבוקר, 30-60 דקות לפני אוכל (על קיבה ריקה לספיגה מיטבית). לא לתת עם סידן, ברזל, או אנטאצידים (מפחיתים ספיגה). מעקב: TSH כל 6-8 שבועות עד יציבות."
    },
    // ==================== לבלב — העשרה (מיקוד למבחן) ====================
    {
        question: "מדוע יש להימנע ממורפין בפנקראטיטיס חריפה?",
        options: [
            { text: "גורם לכווץ סוגר Oddi", correct: true },
            { text: "גורם לשלשולים ואיבוד נוזלים", correct: false },
            { text: "מסתיר את סימן Cullen", correct: false },
            { text: "מעלה הפרשת אנזימים", correct: false }
        ],
        category: "לבלב (מיקוד למבחן)",
        explanation: "מורפין (ואופיואידים מסוימים) עלולים לגרום לכווץ (spasm) של סוגר Oddi — השריר שבמוצא צינור המרה-לבלב. כיווץ הסוגר מגביר את הלחץ בצינור הלבלב ומחמיר פנקראטיטיס. חלופה: Meperidine (Demerol) — פחות כיווץ של Oddi, או NSAIDs."
    },
    {
        question: "מהו ציון Ranson ומה הוא מעריך?",
        options: [
            { text: "מדד חומרה בפנקראטיטיס; ≥ 3 מנבא תמותה", correct: true },
            { text: "סולם חומרה ל-DKA; ≥ 3 מחייב אינסולין IV", correct: false },
            { text: "סולם הערכת הכרה; ≤ 8 מחייב אינטובציה", correct: false },
            { text: "סולם חומרה ל-CKD; ≥ 3 מחייב דיאליזה דחופה", correct: false }
        ],
        category: "לבלב (מיקוד למבחן)",
        explanation: "Ranson Criteria — 11 קריטריונים (5 באשפוז + 6 תוך 48 שעות) לחומרת פנקראטיטיס חריפה. פרמטרים כוללים: גיל, WBC, גלוקוז, LDH, AST (באשפוז), וירידה בהמטוקריט, עליית BUN, סידן < 8, PaO₂, חוסר בסיס, הפרשת נוזלים (ב-48 שעות). ציון ≥ 3 מנבא סיבוכים חמורים."
    }
];
