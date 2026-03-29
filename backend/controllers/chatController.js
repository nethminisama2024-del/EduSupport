const Chat = require('../models/Chat');
const { OpenAIApi, Configuration } = require('openai');

const openAiApiKey = process.env.OPENAI_API_KEY;
const hasValidOpenAiKey =
  openAiApiKey &&
  openAiApiKey !== 'your_openai_api_key_here' &&
  !openAiApiKey.includes('change_me');

const openai = hasValidOpenAiKey
  ? new OpenAIApi(
      new Configuration({
        apiKey: openAiApiKey,
      })
    )
  : null;

const detectSubject = (message) => {
  const text = message.toLowerCase();
  if (
    text.includes('english') ||
    text.includes('grammar') ||
    text.includes('writing') ||
    text.includes('vocabulary')
  ) {
    return 'english';
  }
  if (text.includes('math') || text.includes('algebra') || text.includes('geometry')) {
    return 'math';
  }
  if (text.includes('science') || text.includes('physics') || text.includes('chemistry') || text.includes('biology')) {
    return 'science';
  }
  return 'general';
};

const buildFallbackReply = (message) => {
  const trimmedMessage = message.trim();
  const subject = detectSubject(trimmedMessage);
  const normalizedMessage = trimmedMessage.toLowerCase();

  if (subject === 'english') {
    const hasNegativeIntent =
      normalizedMessage.includes("don't") ||
      normalizedMessage.includes('do not') ||
      normalizedMessage.includes("won't") ||
      normalizedMessage.includes('hate');

    if (hasNegativeIntent) {
      return [
        "No problem. You don't need to start with full grammar lessons.",
        'Start with practical English for daily use:',
        '1. Learn 5 useful sentences each day (self-introduction, asking questions, basic replies).',
        '2. Watch a 5-minute English video with subtitles and repeat key phrases.',
        '3. Write 3 short sentences about your day and read them aloud.',
        'If you want, I can create a 7-day beginner English plan for you right now.',
      ].join('\n\n');
    }

    return [
      'Great choice. Here is a simple way to improve English quickly:',
      '1. Vocabulary: 10 words/day with one example sentence each.',
      '2. Listening: 10 minutes/day (short videos or podcasts).',
      '3. Speaking: read one paragraph aloud and record yourself.',
      '4. Writing: write 5 sentences/day about one topic.',
      'Share your level (beginner/intermediate) and I will build a personalized weekly plan.',
    ].join('\n\n');
  }

  if (subject === 'math') {
    return [
      'Let us make math easier with a clear structure:',
      '1. Choose one topic only (for example: linear equations).',
      '2. Review one worked example step by step.',
      '3. Solve 5 practice questions from easy to medium.',
      '4. Check mistakes and write the corrected method.',
      'Send one specific math question and I will guide you step by step.',
    ].join('\n\n');
  }

  if (subject === 'science') {
    return [
      'A simple science study method:',
      '1. Read one concept and summarize it in 3 lines.',
      '2. Draw a quick diagram (process, cycle, or structure).',
      '3. Answer one "why" and one "how" question about it.',
      '4. Practice 5 short questions.',
      'Tell me your science topic and grade, and I will create a focused revision plan.',
    ].join('\n\n');
  }

  return [
    `I got your message: "${trimmedMessage}"`,
    'I can still help you in study-coach mode.',
    'Send this format for a useful plan: Subject + Topic + Grade + Exam date.',
    'Example: "Science | Photosynthesis | Grade 10 | Exam in 2 weeks".',
  ].join('\n\n');
};

// Send Chat Message and Get AI Reply
const sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;
    const studentId = req.user.id;

    if (!message || message.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Please provide a message',
      });
    }

    // Find or create chat
    let chat = await Chat.findOne({ studentId });

    if (!chat) {
      chat = new Chat({
        studentId,
        messages: [],
      });
    }

    // Add user message
    chat.messages.push({
      role: 'user',
      content: message,
    });

    // Get AI response from OpenAI when configured, otherwise return a local fallback.
    try {
      let botReply;

      if (openai) {
        const response = await openai.createChatCompletion({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content:
                'You are EduBot, a helpful academic assistant. Help students understand concepts, answer study questions, and guide their learning.',
            },
            ...chat.messages.map((msg) => ({
              role: msg.role,
              content: msg.content,
            })),
          ],
          max_tokens: 500,
          temperature: 0.7,
        });

        botReply = response.data.choices[0].message.content;
      } else {
        botReply = buildFallbackReply(message);
      }

      // Add AI reply to chat
      chat.messages.push({
        role: 'assistant',
        content: botReply,
      });

      await chat.save();

      res.status(200).json({
        success: true,
        message: 'Message sent successfully',
        response: botReply,
        reply: botReply,
        mode: openai ? 'ai' : 'fallback',
        chat,
        history: chat.messages,
      });
    } catch (openaiError) {
      console.error('OpenAI API Error:', openaiError);
      return res.status(500).json({
        success: false,
        message: 'Failed to get AI response',
        error: openaiError.message,
      });
    }
  } catch (error) {
    next(error);
  }
};

// Get Chat History
const getChatHistory = async (req, res, next) => {
  try {
    const studentId = req.user.id;

    const chat = await Chat.findOne({ studentId });

    if (!chat) {
      return res.status(200).json({
        success: true,
        message: 'No chat history found',
        mode: openai ? 'ai' : 'fallback',
        history: [],
        messages: [],
      });
    }

    res.status(200).json({
      success: true,
      mode: openai ? 'ai' : 'fallback',
      history: chat.messages,
      messages: chat.messages,
      chat,
    });
  } catch (error) {
    next(error);
  }
};

// Clear Chat History
const clearChat = async (req, res, next) => {
  try {
    const studentId = req.user.id;

    await Chat.deleteOne({ studentId });

    res.status(200).json({
      success: true,
      message: 'Chat history cleared successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendMessage,
  getChatHistory,
  clearChat,
};
