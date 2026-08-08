import { buildFeedbackPath, extractFeedback } from './feedback'

function Handler (req, res) {
    const feedbackId = req.query.feedbackId;
    const filePath = buildFeedbackPath();
    const feedbackData = extractFeedback(filePath);

    const selectedFeedback = feedbackData.find((feedback) => feedback.id === feedbackId);

    res.status(201).json({ feedback: selectedFeedback })
}

export default Handler;