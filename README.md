# course-8folder
# Next.js Feedback & API Routes Demo

ეს არის სასწავლო/სატესტო Full-Stack აპლიკაცია, აგებული **Next.js**-ზე. პროექტის მთავარი მიზანია შიდა API მარშრუტების (API Routes) მუშაობის პრინციპისა და Frontend-Backend ურთიერთქმედების შესწავლა.

---

## 🚀 ფუნქციონალი

* **Feedback-ის გაგზავნა (POST Request):** მომხმარებელს შეუძლია შეიყვანოს ელფოსტა და ტექსტური უკუკავშირი. მონაცემები იგზავნება `/api/feedback` ენდპოინტზე და ინახება JSON ფაილში.
* **Feedback-ის ჩატვირთვა (GET Request):** "Load Feedback" ღილაკზე დაჭერით აპლიკაცია წამოიღებს შენახულ ჩანაწერებს API-დან და გამოიტანს ეკრანზე.

---

## 🛠 ტექნოლოგიები

* **Framework:** Next.js (React)
* **Backend:** Next.js API Routes (`/pages/api/feedback.js` ან `/app/api/route.js`)
* **Storage:** Local JSON File (`data/feedback.json`)

---

## 📦 ინსტალაცია და გაშვება

1. **რეპოზიტორიის კლონირება:**
   ```bash
   git clone <repository-url>
   cd <project-folder>