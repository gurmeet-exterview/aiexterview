import { useEffect, useState } from "react";

const aiFeedbackMessages = [
  "🧠 Thinking like an interviewer...",
  "🔍 Analyzing your response carefully...",
  "📊 Evaluating your strengths and areas to improve...",
  "📝 Writing personalized feedback...",
];

export const useTypingEffect = (isLoading: boolean) => {
  const [message, setMessage] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);
  const [showAllMessages, setShowAllMessages] = useState(false);

  useEffect(() => {
    if (!isLoading || messageIndex >= aiFeedbackMessages.length) return;

    // Immediately set the next message when loading
    setMessage(aiFeedbackMessages[messageIndex]);

    // Proceed to next message after a short delay to give the user time to read
    const messageTimeout = setTimeout(() => {
      setMessage(""); // Clear the current message
      setMessageIndex((prevIndex) => prevIndex + 1); // Move to the next message
    }, 1000); // Show each message for 2 seconds (adjust as necessary)

    // Once all messages are shown, mark as complete
    if (messageIndex >= aiFeedbackMessages.length - 1) {
      setShowAllMessages(true);
    }

    return () => clearTimeout(messageTimeout); // Cleanup the timeout when necessary
  }, [isLoading, messageIndex]);

  return { message, showAllMessages, setShowAllMessages, setMessageIndex, messageIndex, setMessage };
};
