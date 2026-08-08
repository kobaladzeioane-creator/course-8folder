// 1. დავამატეთ useState-ის იმპორტი
import { useRef, useState } from "react"; 

function HomePage() {
  // 2. შევქმენით სახელმწიფო (State) ფიდბექების სიისთვის (ნაგულისხმევად ცარიელი მასივია)
  const [feedbackItems, setFeedbackItems] = useState([]); 

  const EmailInputRef = useRef();
  const FeedbackInputRef = useRef();

  function SubmitFormatHandler (event) {
    event.preventDefault();

    const EnteredEmail = EmailInputRef.current.value;
    const EnteredFeedback = FeedbackInputRef.current.value

    const reqBody = { email: EnteredEmail, text: EnteredFeedback };

    fetch('/api/feedback', {
      method: 'POST',
      body: JSON.stringify(reqBody),
      headers: {
        'Content-Type': 'application/json'
      }
    }).then(response => response.json()).then((data) => console.log(data));
  }

  function loadFeedbackHandler() {
    fetch('/api/feedback')
      .then((response) => response.json())
      .then((data) => {
        // 3. აქ სახელი დაწერილია პატარა 'b'-თი: feedbackItems
        setFeedbackItems(data.feedback); 
      })
  }

  return (
    <div>
      <h1>The Home Page</h1>
      <form onSubmit={SubmitFormatHandler}>
        <div>
          <label htmlFor="email">Your Email Address</label>
          <input type="email" id="email" ref={EmailInputRef}/>
        </div>
        <div>
          <label htmlFor="feedback">Your Feedback</label>
          <textarea id="feedback" rows='5' ref={FeedbackInputRef}></textarea>
        </div>
        <button>Send Feedback</button>
      </form>
      <hr />
      <button onClick={loadFeedbackHandler}>Load Feedback</button>
      <ol>
        {/* 4. აქაც სახელი სწორად წერია პატარა 'b'-თი: feedbackItems */}
        {feedbackItems?.map((item) => (
          <li key={item.id}>{item.text}</li>
        ))}
      </ol>
    </div>
  );
}

export default HomePage;