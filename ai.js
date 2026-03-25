// AI Mock Service
// Simulates delay and returns mock data

const AI = {
    // Utility to inject realistic delay
    delay(ms = 2500) {
        return new Promise(resolve => setTimeout(resolve, ms));
    },

    async generateNotes(topic, type = 'short') {
        await this.delay(3000); // Simulate API latency

        const contentLength = type === 'short' ? 3 : 6;
        let paragraphs = [];

        for (let i = 1; i <= contentLength; i++) {
            paragraphs.push(`This is a simulated ${type === 'short' ? 'brief' : 'detailed'} paragraph about **${topic}**. The AI would normally analyze vast knowledge bases to synthesize exactly what you need here. Understanding the core concepts of ${topic} involves recognizing its fundamental principles.`);
        }

        const mdContent = `
# Comprehensive Guide to ${topic}
*Generated automatically by Smart AI*

## 1. Introduction
${paragraphs[0]}

## 2. Key Concepts
- **Core Principle**: The fundamental nature of ${topic}
- **Implications**: How it affects the wider domain
- **Applications**: Real-world usage

${paragraphs[1]}

## 3. Deep Dive
${paragraphs[2] || ''}
${paragraphs[3] || ''}

## 4. Summary & Takeaways
${paragraphs[4] || ''}
To master ${topic}, regular practice and understanding of these key principles is essential.
        `;

        return {
            topic: topic,
            type: type,
            content: mdContent
        };
    },

    async generateQuiz(topic, questionsCount = 5) {
        await this.delay(2000);

        const mockQuestions = [];

        for (let i = 0; i < questionsCount; i++) {
            mockQuestions.push({
                id: `q_${i}`,
                question: `Which of the following best describes a key element of ${topic} - Question ${i + 1}?`,
                options: [
                    "A plausible but incorrect answer",
                    "The absolutely correct answer to this concept",
                    "A common misconception",
                    "A totally unrelated concept"
                ],
                correctAnswerIndex: 1, // Let's make B correct for all mock questions
                explanation: `The correct answer describes the exact definition of the principle inside ${topic}.`
            });
        }

        return {
            topic: topic,
            questions: mockQuestions
        };
    },

    async generateSummary(text) {
        await this.delay(1500);
        return `This is a concise AI-generated summary of the provided text. It has extracted the core arguments and ignored fluff.`;
    }
};
