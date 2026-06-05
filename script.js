/* ============================================
   FocusMate AI — Smart Simulated Chat Engine
   Context-aware, topic-detecting AI chatbot
   ============================================ */

(() => {
    'use strict';

    // ── DOM References ──
    const chatArea = document.getElementById('chat-area');
    const messagesContainer = document.getElementById('messages-container');
    const welcomeScreen = document.getElementById('welcome-screen');
    const typingIndicator = document.getElementById('typing-indicator');
    const messageInput = document.getElementById('message-input');
    const btnSend = document.getElementById('btn-send');
    const btnClear = document.getElementById('btn-clear');
    const btnExport = document.getElementById('btn-export');
    const btnSettings = document.getElementById('btn-settings');
    const btnSettingsClose = document.getElementById('btn-settings-close');
    const settingsPanel = document.getElementById('settings-panel');
    const settingsOverlay = document.getElementById('settings-overlay');
    const systemPromptInput = document.getElementById('system-prompt');
    const responseSpeedSlider = document.getElementById('response-speed');
    const speedValue = document.getElementById('speed-value');
    const btnSaveSettings = document.getElementById('btn-save-settings');

    // ── State ──
    let conversationHistory = [];
    let systemPrompt = '';
    let responseDelay = 1200;
    let isTyping = false;

    // ── Response Templates ──
    const responses = {

        greetings: [
            "Hey there! 👋 I'm FocusMate AI, your intelligent conversation partner. What would you like to explore today?",
            "Hello! Great to see you. I'm here to help with coding, career advice, brainstorming, or just a good chat. What's on your mind?",
            "Hi! Welcome to FocusMate. Whether you need help with a tricky bug, want career tips, or just want to think out loud — I'm all ears. 🎧",
            "Hey! 😊 I'm your AI buddy. Ask me anything — from Python to philosophy, I've got you covered.",
            "Hello there! Ready to make today productive? Let me know how I can help!",
            "Hi! I'm FocusMate — think of me as your brainstorming partner, study buddy, and code reviewer all in one. What's up?",
            "Welcome! 🌟 I'm excited to chat. What challenge are we tackling today?",
            "Hey! Hope you're having a great day. I'm here whenever you need a hand with anything."
        ],

        farewell: [
            "Take care! 👋 Remember, I'm always here whenever you need a brainstorming partner. See you soon!",
            "Goodbye! It was great chatting. Come back anytime — I'll be right here. ✨",
            "See you later! Keep building amazing things. I believe in you! 🚀",
            "Bye for now! Don't forget — consistent effort beats talent every time. Keep going! 💪",
            "Until next time! If you ever get stuck, you know where to find me. Take care! 🌟",
            "Farewell! It's been a pleasure. Wishing you productive coding sessions ahead! 🎯"
        ],

        coding_general: [
            "Great question! Let me break this down for you.\n\n🔹 First, let's think about the problem space — what are you trying to achieve?\n🔹 Then we can pick the right approach and data structures.\n🔹 Finally, we'll optimize for readability and performance.\n\nCould you share more details about your specific use case?",
            "Coding is all about breaking complex problems into smaller, manageable pieces. Here's my approach:\n\n1️⃣ Understand the input/output requirements\n2️⃣ Choose the right algorithm\n3️⃣ Write clean, readable code\n4️⃣ Test edge cases\n\nWhat specific aspect would you like to dive into?",
            "I'd love to help with that! When tackling coding problems, I always recommend:\n\n• Start with pseudocode\n• Think about edge cases early\n• Use meaningful variable names\n• Write tests alongside your code\n\nWant me to walk through a specific example?",
            "That's a solid question. Here's how I'd think about it:\n\n**Step 1:** Define the problem clearly\n**Step 2:** Consider brute force first, then optimize\n**Step 3:** Think about time and space complexity\n**Step 4:** Implement and test\n\nShall we work through it together?"
        ],

        coding_python: [
            "Python is fantastic for this! Here's a clean approach:\n\n```python\n# Using list comprehension for elegance\nresult = [process(item) for item in data if condition(item)]\n```\n\nPython's readability makes it perfect for rapid prototyping. Want me to elaborate on any specific Python concept?",
            "In Python, I'd recommend leveraging built-in functions and comprehensions:\n\n• Use `enumerate()` instead of manual counters\n• Leverage `zip()` for parallel iteration\n• Consider `collections.defaultdict` for grouping\n• Use f-strings for clean formatting\n\nWhich Python topic interests you most?",
            "Python tip: The `itertools` and `functools` modules are incredibly powerful. For example:\n\n• `itertools.chain()` — flatten nested iterables\n• `functools.lru_cache` — instant memoization\n• `collections.Counter` — frequency counting made easy\n\nThese can make your code both cleaner and faster! 🐍"
        ],

        coding_javascript: [
            "JavaScript is incredibly versatile! Here are some modern patterns I love:\n\n```javascript\n// Destructuring + default values\nconst { name = 'Guest', role = 'user' } = userData;\n\n// Optional chaining\nconst city = user?.address?.city ?? 'Unknown';\n```\n\nModern JS has so many elegant features. What are you building?",
            "For JavaScript, here's my advice:\n\n✅ Use `const` by default, `let` when needed\n✅ Leverage async/await over raw Promises\n✅ Use template literals for string building\n✅ Consider `Map` and `Set` for better performance\n✅ Arrow functions for clean callbacks\n\nWhat specific JS challenge are you facing?",
            "JavaScript pro tip: Understanding closures, the event loop, and prototypes will make you 10x more effective. Here's a quick rundown:\n\n🔸 **Closures** — functions that remember their scope\n🔸 **Event Loop** — how async code actually executes\n🔸 **Prototypes** — the foundation of JS inheritance\n\nWant me to deep-dive into any of these?"
        ],

        coding_web: [
            "Web development is such a rewarding field! Here's my recommended stack for 2024:\n\n🎨 **Frontend:** React/Next.js or Vue.js\n⚙️ **Backend:** Node.js with Express or Python with FastAPI\n🗄️ **Database:** PostgreSQL or MongoDB\n🚀 **Deploy:** Vercel, Railway, or AWS\n\nWhat part of the web stack interests you?",
            "For modern web development, focus on these fundamentals:\n\n1. **Semantic HTML** — accessibility matters\n2. **CSS Grid & Flexbox** — master layouts\n3. **JavaScript ES6+** — modern syntax is a must\n4. **API design** — REST or GraphQL\n5. **Performance** — lazy loading, code splitting\n\nWhich area would you like to explore?",
            "Building great web apps is about balancing UX, performance, and maintainability:\n\n• Use a component-based architecture\n• Implement responsive design from the start\n• Optimize images and bundle sizes\n• Add proper error handling\n• Write meaningful tests\n\nTell me about your project and I'll give specific advice! 🌐"
        ],

        math: [
            "Let me break this down step by step! 📐\n\nMathematics is all about building on foundations. Here's my approach:\n\n1. Identify what type of problem it is\n2. Recall relevant formulas/theorems\n3. Set up the equation\n4. Solve systematically\n5. Verify the answer\n\nCan you share the specific problem? I'll walk through the solution!",
            "Math is beautiful when you understand the 'why' behind the formulas. 🧮\n\nHere are some general tips:\n• Draw diagrams for geometry/graph problems\n• Look for patterns in sequences\n• Break complex problems into simpler sub-problems\n• Always check your answer by substituting back\n\nWhat kind of math are you working on?",
            "I love math problems! Let me help you think through this.\n\nThe key is to:\n✨ Identify the given information\n✨ Determine what you need to find\n✨ Choose the right approach (algebraic, geometric, etc.)\n✨ Show your work step by step\n\nShare the problem and let's solve it together!",
            "Mathematics tip: Many complex problems become simple once you find the right representation.\n\n• Algebra → Think in terms of equations\n• Geometry → Visualize with diagrams\n• Calculus → Think about rates of change\n• Statistics → Think about distributions\n\nWhat mathematical concept can I help you with?",
            "Let's approach this mathematically! 🔢\n\nStep-by-step problem solving is key:\n1. Read the problem carefully\n2. Identify knowns and unknowns\n3. Write relevant equations\n4. Solve step by step\n5. Check if the answer makes sense\n\nPaste the problem and I'll guide you through it!"
        ],

        about_ai: [
            "Great question about AI! 🤖\n\nArtificial Intelligence is one of the most transformative technologies of our time. Here's a quick overview:\n\n• **Machine Learning** — Systems that learn from data\n• **Deep Learning** — Neural networks with many layers\n• **NLP** — Understanding and generating human language\n• **Computer Vision** — Making machines 'see'\n• **Reinforcement Learning** — Learning through trial and error\n\nWhat aspect of AI fascinates you most?",
            "AI is such a fascinating field! Let me share some insights:\n\n🧠 Modern AI is primarily powered by large neural networks trained on massive datasets. Key milestones include:\n\n• 2012 — AlexNet revolutionized computer vision\n• 2017 — Transformers changed NLP forever\n• 2020+ — Large Language Models (GPT, etc.) emerged\n\nThe future is incredibly exciting. What would you like to know?",
            "As an AI myself, I find this topic particularly interesting! 😄\n\nHere's what you should know:\n\n1. **AI ≠ AGI** — Current AI is narrow, not general\n2. **Data is king** — Models are only as good as their data\n3. **Ethics matter** — Bias, privacy, and fairness are crucial\n4. **AI is a tool** — It augments human capability\n\nAny specific AI topic you'd like to explore?",
            "Artificial Intelligence is reshaping every industry:\n\n🏥 Healthcare — Drug discovery, diagnostics\n🚗 Transportation — Autonomous vehicles\n💰 Finance — Fraud detection, trading\n🎨 Creative — Art, music, writing\n📚 Education — Personalized learning\n\nThe possibilities are endless! What interests you about AI?"
        ],

        prompt_engineering: [
            "Prompt engineering is such an important skill in the AI era! 🎯\n\nHere are my top tips:\n\n1. **Be specific** — Vague prompts = vague results\n2. **Give context** — Tell the AI what role to play\n3. **Use examples** — Show the format you want\n4. **Iterate** — Refine your prompts based on output\n5. **Chain prompts** — Break complex tasks into steps\n\nWant me to help you craft a specific prompt?",
            "Mastering prompt engineering can 10x your productivity with AI tools. Here's the framework I use:\n\n📋 **Structure your prompt:**\n• Role: 'You are a senior software engineer...'\n• Task: 'Review this code for bugs...'\n• Context: 'This is a React component that...'\n• Format: 'Provide feedback as a numbered list...'\n• Constraints: 'Keep suggestions under 5 points...'\n\nThis structure works amazingly well!",
            "Advanced prompt engineering techniques:\n\n🔹 **Chain of Thought** — Ask the AI to 'think step by step'\n🔹 **Few-Shot Learning** — Provide examples of desired output\n🔹 **Role Playing** — Assign a persona to the AI\n🔹 **Constraints** — Set clear boundaries\n🔹 **Meta-prompting** — Ask the AI to improve your prompt\n\nWhich technique would you like to learn more about?"
        ],

        career_advice: [
            "Career advice is something I'm passionate about! 🎯\n\nHere are my top recommendations for growing in tech:\n\n1. **Build projects** — Portfolio > Resume for developers\n2. **Learn in public** — Blog, tweet, contribute to open source\n3. **Network genuinely** — Help others without expecting returns\n4. **Stay curious** — Technology evolves; so should you\n5. **Soft skills matter** — Communication is as important as coding\n\nWhat specific career challenge are you facing?",
            "Looking to advance your career? Here's what I've seen work:\n\n✨ **For juniors:**\n• Focus on fundamentals, not frameworks\n• Contribute to open source\n• Build 3-5 solid portfolio projects\n\n✨ **For mid-level:**\n• Mentor others\n• Lead technical decisions\n• Deep-dive into system design\n\n✨ **For seniors:**\n• Think architecturally\n• Develop business acumen\n• Build your personal brand\n\nWhere are you in your journey?",
            "Here's my career framework for tech professionals:\n\n📈 **Short-term (3-6 months):**\n• Master your current tech stack\n• Complete one impressive side project\n• Start networking at meetups/online\n\n📈 **Medium-term (6-12 months):**\n• Learn a complementary skill\n• Get a certification if relevant\n• Start contributing to open source\n\n📈 **Long-term (1-2 years):**\n• Become a subject matter expert\n• Start mentoring/teaching\n• Build your reputation in the community\n\nWhat's your timeline looking like?",
            "Resume and interview tips for tech roles:\n\n📝 **Resume:**\n• Lead with impact, not responsibilities\n• Use metrics: 'Reduced load time by 40%'\n• Keep it to 1 page for < 5 years experience\n• Include links to GitHub and portfolio\n\n🎤 **Interviews:**\n• Practice coding on a whiteboard/paper\n• Use the STAR method for behavioral questions\n• Ask thoughtful questions about the team\n• Be honest about what you don't know\n\nNeed specific help with any of these?"
        ],

        motivation: [
            "I hear you! Everyone goes through those moments. Here's the truth:\n\n💪 **Progress isn't always visible.** Every line of code you write, every concept you struggle with — it's all building your skills.\n\nRemember:\n• The best developers were once beginners\n• Struggling means you're learning\n• Consistency beats intensity\n• Take breaks — they're productive too\n\nYou've got this! What would help you most right now?",
            "Here's what I believe: 🌟\n\n'The expert in anything was once a beginner.'\n\nTips for staying motivated:\n1. Set small, achievable daily goals\n2. Celebrate every win, no matter how small\n3. Find a community (even online)\n4. Remember why you started\n5. It's okay to have off days\n\nYou're already doing great by showing up and asking. Keep going! 🚀",
            "Motivation comes and goes, but discipline stays. Here's my advice:\n\n🎯 **When you feel stuck:**\n• Step away for 15 minutes\n• Work on something fun/easy first\n• Pair program with someone\n• Remember your 'why'\n\n🎯 **Daily habits that help:**\n• Code for at least 30 min daily\n• Read one tech article\n• Solve one easy problem\n• Reflect on what you learned\n\nSmall steps, big results. I'm rooting for you! 💫",
            "Feeling overwhelmed? That's completely normal in tech — there's SO much to learn. But here's the secret:\n\n🔑 You don't need to know everything. You need to know how to learn.\n\nAction plan:\n1. Pick ONE thing to focus on this week\n2. Block out distractions for 25 min (Pomodoro!)\n3. Build something small but complete\n4. Share it — get feedback\n5. Iterate and improve\n\nYou're capable of amazing things. Trust the process! ✨"
        ],

        general_knowledge: [
            "That's a really interesting topic! Let me share what I know:\n\nI'll give you a well-rounded perspective covering the key points. The most important thing to remember is that understanding context is just as important as knowing facts.\n\nWould you like me to go deeper into any specific aspect?",
            "Great question! Let me organize my thoughts on this:\n\n🔸 **The big picture:** Understanding the fundamentals is key\n🔸 **Key details:** Let me highlight what matters most\n🔸 **Practical takeaway:** Here's what you can do with this knowledge\n\nWant me to elaborate on any part?",
            "I find this fascinating! Here's what I can tell you:\n\nThe key thing to understand is that most topics are interconnected. What seems simple on the surface often has layers of depth.\n\nLet me know if you'd like me to:\n• Explain it more simply\n• Go deeper into the details\n• Give practical examples\n• Recommend resources to learn more",
            "That's a great topic to explore! Here's my take:\n\nEvery subject has core principles that, once understood, make everything else click. The best way to learn is to:\n\n1. Start with the fundamentals\n2. Ask 'why' at every step\n3. Connect new info to what you already know\n4. Teach it to someone else\n\nWant to dive deeper into this?"
        ],

        humor: [
            "Ha! I love it 😄\n\nHere's a tech joke for you:\n\nWhy do programmers prefer dark mode?\nBecause light attracts bugs! 🐛\n\nBut seriously, I'm here if you want to chat about anything — or if you just need more terrible jokes. I've got plenty! 😆",
            "LOL, nice one! 😂\n\nSpeaking of fun:\n\n> There are only 10 types of people in the world: those who understand binary and those who don't.\n\nI've got jokes for days! But I'm also great at serious conversations. What's it gonna be? 🤔",
            "Haha! I appreciate the humor. Here's one back:\n\nA SQL query walks into a bar, walks up to two tables and asks...\n'Can I JOIN you?' 🍻\n\nOkay, okay — I'll stop. Unless you want more! What else can I help with? 😄"
        ],

        thanks: [
            "You're very welcome! 😊 That's what I'm here for. Don't hesitate to ask if anything else comes up!",
            "Happy to help! 🌟 Remember, no question is too small. I'm always here if you need me.",
            "My pleasure! Helping you is literally what I live for. 😄 Anything else on your mind?",
            "Glad I could help! 🎉 Feel free to come back anytime. I'm always ready for our next chat.",
            "Anytime! That's what friends are for. 😊 Is there anything else you'd like to explore?",
            "You're welcome! It makes me happy when I can help. Let me know if you need anything else! ✨"
        ],

        help: [
            "Here's everything I can do for you! 🎯\n\n💻 **Coding Help** — Python, JavaScript, web dev, debugging, algorithms\n📐 **Math** — Step-by-step problem solving, concepts, formulas\n🤖 **AI & Tech** — Explain AI concepts, prompt engineering tips\n🚀 **Career** — Resume advice, interview prep, growth strategies\n💡 **Brainstorming** — Idea generation, project planning\n🌟 **Motivation** — When you need a pick-me-up\n⚙️ **Settings** — Customize my personality via the settings panel\n\n**Tips:**\n• Click the ⚙️ icon to customize my behavior\n• Use the 📥 button to export our chat\n• Press Shift+Enter for multi-line messages\n\nWhat would you like to explore?",
            "I'm your versatile AI assistant! Here's how I can help:\n\n🔹 Ask me coding questions in any language\n🔹 Get career and resume advice\n🔹 Solve math problems step by step\n🔹 Learn about AI and prompt engineering\n🔹 Brainstorm ideas for projects\n🔹 Get motivated when you're feeling stuck\n\nJust type naturally — I'll figure out what you need! 🧠"
        ],

        confused: [
            "Hmm, I want to make sure I give you the best answer! Could you rephrase that or give me a bit more context? 🤔\n\nYou can ask me about:\n• Coding & development\n• Mathematics\n• Career advice\n• AI & technology\n• Or just chat!\n\nI'm all ears! 👂",
            "Interesting! I want to understand you better. Could you elaborate a bit?\n\nThe more context you give me, the more helpful I can be. For example:\n• What problem are you trying to solve?\n• What have you tried so far?\n• What outcome are you looking for?\n\nI'm here to help! 😊"
        ],

        identity: [
            "I'm FocusMate AI! 🤖✨\n\nI'm an intelligent chat assistant built to be your personal productivity partner. Here's what makes me special:\n\n• I remember our entire conversation for context\n• I detect topics and tailor my responses\n• I can help with coding, math, career, AI, and more\n• You can customize my personality in Settings ⚙️\n\nI was crafted with care by Dhanush Varma as a showcase of modern web development. Pretty cool, right? 😎",
            "I'm FocusMate AI — your smart, friendly conversation partner! 🌟\n\nThink of me as that one friend who:\n• Actually knows how to code\n• Remembers what you said earlier\n• Gives career advice without judgment\n• Has terrible but endearing jokes\n\nPowered by clever engineering and a lot of love! ❤️"
        ],

        project_ideas: [
            "Here are some awesome project ideas! 🚀\n\n**Beginner:**\n• Weather dashboard with API integration\n• Personal portfolio website\n• Todo app with drag-and-drop\n\n**Intermediate:**\n• Real-time chat application\n• E-commerce product page\n• Markdown blog engine\n\n**Advanced:**\n• AI-powered code reviewer\n• Real-time collaboration tool\n• Browser-based game engine\n\nThe best project is one that solves YOUR problem. What interests you?",
            "Looking for project inspiration? Try these:\n\n🎯 **Build something you'll actually use:**\n• Habit tracker with streaks\n• Expense manager with charts\n• Recipe saver & meal planner\n\n🎯 **Impress recruiters:**\n• Full-stack CRUD app with auth\n• API with documentation\n• Open-source contribution\n\n🎯 **Challenge yourself:**\n• Build a compiler/interpreter\n• Create a browser extension\n• Design a microservices architecture\n\nWhat's your skill level?"
        ],

        debugging: [
            "Debugging is an art! 🔍 Here's my systematic approach:\n\n1. **Reproduce the bug** — Can you trigger it consistently?\n2. **Read the error** — Error messages are your friends\n3. **Check recent changes** — What did you change last?\n4. **Use console.log / print** — The classic, but it works\n5. **Rubber duck it** — Explain the code line by line\n6. **Take a break** — Fresh eyes catch bugs faster\n\nPaste your error message and I'll help you decode it! 🐛",
            "Let's squash that bug! 🐛\n\nCommon debugging strategies:\n\n• **Stack trace** — Read it bottom to top\n• **Binary search** — Comment out half the code\n• **Git bisect** — Find the exact commit\n• **Logging** — Add strategic log statements\n• **Debugger** — Step through line by line\n\nWhat error are you seeing? Let me help! 💪"
        ],

        data_structures: [
            "Data structures are the foundation of efficient code! 📊\n\n**Essential ones to know:**\n\n🔹 **Array/List** — O(1) access, O(n) search\n🔹 **Hash Map** — O(1) average lookup\n🔹 **Stack/Queue** — LIFO/FIFO operations\n🔹 **Linked List** — Efficient insertions\n🔹 **Tree** — Hierarchical data\n🔹 **Graph** — Network/relationship modeling\n🔹 **Heap** — Priority-based retrieval\n\nThe key is knowing WHEN to use each one. Which one would you like to explore?",
            "Choosing the right data structure can make or break your solution. Here's a quick cheat sheet:\n\n• Need fast lookup? → **Hash Map**\n• Need ordered data? → **BST or Sorted Array**\n• Need FIFO? → **Queue**\n• Need LIFO? → **Stack**\n• Need priority? → **Heap**\n• Need relationships? → **Graph**\n\nWant me to explain any of these in detail with examples?"
        ]
    };

    // ── Topic Detection ──
    const topicPatterns = [
        {
            topic: 'greeting',
            key: 'greetings',
            patterns: [/^(hi|hey|hello|howdy|hola|yo|sup|what'?s up|good (morning|afternoon|evening)|greetings)/i,
                        /^(how are you|how do you do|nice to meet)/i]
        },
        {
            topic: 'farewell',
            key: 'farewell',
            patterns: [/\b(bye|goodbye|see you|farewell|take care|gotta go|ttyl|later|cya|good night|nite)\b/i]
        },
        {
            topic: 'thanks',
            key: 'thanks',
            patterns: [/\b(thanks?|thank you|thx|ty|appreciate|grateful)\b/i]
        },
        {
            topic: 'identity',
            key: 'identity',
            patterns: [/\b(who are you|what are you|your name|about yourself|introduce yourself|what can you do)\b/i]
        },
        {
            topic: 'help',
            key: 'help',
            patterns: [/^(help|commands|features|what can|how to use|usage)$/i, /\b(help me|show me what you can)\b/i]
        },
        {
            topic: 'humor',
            key: 'humor',
            patterns: [/\b(joke|funny|lol|lmao|haha|rofl|😂|😄|humor|make me laugh)\b/i]
        },
        {
            topic: 'motivation',
            key: 'motivation',
            patterns: [/\b(motivat|inspir|stuck|overwhelm|can't do|imposter|burnout|frustrated|discouraged|give up|hopeless|depressed)\b/i]
        },
        {
            topic: 'prompt_engineering',
            key: 'prompt_engineering',
            patterns: [/\b(prompt engineer|prompt design|prompt tips|chatgpt tips|llm prompt|write.*prompt|craft.*prompt)\b/i]
        },
        {
            topic: 'career',
            key: 'career_advice',
            patterns: [/\b(career|resume|interview|job|hire|hiring|salary|negoti|portfolio|linkedin|promotion|raise)\b/i]
        },
        {
            topic: 'about_ai',
            key: 'about_ai',
            patterns: [/\b(artificial intelligence|machine learning|deep learning|neural network|nlp|computer vision|gpt|llm|transformer|ai model|train.*model)\b/i]
        },
        {
            topic: 'debugging',
            key: 'debugging',
            patterns: [/\b(debug|bug|error|exception|crash|broken|not working|fix.*code|issue|problem.*code|troubleshoot)\b/i]
        },
        {
            topic: 'data_structures',
            key: 'data_structures',
            patterns: [/\b(data structure|algorithm|big o|complexity|array|linked list|hash map|hash table|binary tree|graph|heap|stack|queue|sort|search algorithm)\b/i]
        },
        {
            topic: 'project_ideas',
            key: 'project_ideas',
            patterns: [/\b(project idea|what (to|should I) build|side project|portfolio project|beginner project)\b/i]
        },
        {
            topic: 'coding_python',
            key: 'coding_python',
            patterns: [/\b(python|django|flask|fastapi|pip|pandas|numpy|matplotlib|pytorch|tensorflow)\b/i]
        },
        {
            topic: 'coding_javascript',
            key: 'coding_javascript',
            patterns: [/\b(javascript|js|node\.?js|react|vue|angular|express|typescript|npm|webpack|vite|next\.?js)\b/i]
        },
        {
            topic: 'coding_web',
            key: 'coding_web',
            patterns: [/\b(html|css|web dev|frontend|backend|full.?stack|responsive|api|rest|graphql|database|sql|mongo|deploy)\b/i]
        },
        {
            topic: 'coding_general',
            key: 'coding_general',
            patterns: [/\b(code|coding|program|function|variable|loop|class|object|method|compile|syntax|develop|software|engineer)\b/i]
        },
        {
            topic: 'math',
            key: 'math',
            patterns: [/\b(math|calcul|algebra|geometry|equation|formula|integral|derivative|matrix|statistic|probability|trigonometry|theorem|solve|compute|arithmetic)\b/i,
                        /\b(\d+\s*[\+\-\*\/\^]\s*\d+)/]
        }
    ];

    // ── Detect Topic ──
    function detectTopic(message) {
        const lowerMsg = message.toLowerCase().trim();

        for (const { topic, key, patterns } of topicPatterns) {
            for (const pattern of patterns) {
                if (pattern.test(lowerMsg)) {
                    return { topic, key };
                }
            }
        }

        return { topic: 'general', key: 'general_knowledge' };
    }

    // ── Generate Response ──
    function generateResponse(userMessage) {
        const { topic, key } = detectTopic(userMessage);
        const pool = responses[key] || responses.general_knowledge;

        // Pick a response, avoiding the last one used for this topic
        let index;
        const lastKey = `_last_${key}`;
        do {
            index = Math.floor(Math.random() * pool.length);
        } while (pool.length > 1 && index === (window[lastKey] ?? -1));
        window[lastKey] = index;

        let response = pool[index];

        // Context awareness — reference previous messages
        if (conversationHistory.length > 2) {
            const contextPhrases = [
                "\n\nBy the way, I noticed we were discussing some great topics earlier — feel free to circle back anytime!",
                "\n\nBuilding on our conversation so far, I think you're on the right track!",
                "",
                "",
                "",
                ""
            ];
            const phrase = contextPhrases[Math.floor(Math.random() * contextPhrases.length)];
            response += phrase;
        }

        // If system prompt is set, add persona flavor
        if (systemPrompt) {
            const personaPrefix = getPersonaPrefix(systemPrompt);
            if (personaPrefix) {
                response = personaPrefix + response;
            }
        }

        return response;
    }

    // ── Persona Prefix from System Prompt ──
    function getPersonaPrefix(prompt) {
        const lower = prompt.toLowerCase();
        if (lower.includes('coding') || lower.includes('developer') || lower.includes('programmer')) {
            const prefixes = ['*Puts on coding hat* 🎩\n\n', '*In developer mode* 💻\n\n', ''];
            return prefixes[Math.floor(Math.random() * prefixes.length)];
        }
        if (lower.includes('career') || lower.includes('coach')) {
            const prefixes = ['*Career coach mode activated* 🎯\n\n', '*Thinking as your mentor* 🌟\n\n', ''];
            return prefixes[Math.floor(Math.random() * prefixes.length)];
        }
        if (lower.includes('creative') || lower.includes('writing')) {
            const prefixes = ['*Creative mode on* ✍️\n\n', '*Channeling creativity* 🎨\n\n', ''];
            return prefixes[Math.floor(Math.random() * prefixes.length)];
        }
        if (lower.includes('math') || lower.includes('tutor')) {
            const prefixes = ['*Math tutor mode* 📐\n\n', ''];
            return prefixes[Math.floor(Math.random() * prefixes.length)];
        }
        return '';
    }

    // ── Format Time ──
    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    // ── Create Message Element ──
    function createMessageElement(role, text, time) {
        const row = document.createElement('div');
        row.className = `message-row ${role}`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = role === 'user' ? '👤' : '🤖';

        const content = document.createElement('div');
        content.className = 'message-content';

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.textContent = text;

        const timestamp = document.createElement('div');
        timestamp.className = 'message-time';
        timestamp.textContent = time || formatTime(new Date());

        content.appendChild(bubble);
        content.appendChild(timestamp);

        row.appendChild(avatar);
        row.appendChild(content);

        return row;
    }

    // ── Scroll to Bottom ──
    function scrollToBottom() {
        requestAnimationFrame(() => {
            chatArea.scrollTop = chatArea.scrollHeight;
        });
    }

    // ── Show/Hide Welcome ──
    function updateWelcomeVisibility() {
        if (conversationHistory.length > 0) {
            welcomeScreen.style.display = 'none';
        } else {
            welcomeScreen.style.display = 'flex';
        }
    }

    // ── Send Message ──
    async function sendMessage(text) {
        const trimmed = text.trim();
        if (!trimmed || isTyping) return;

        // Hide welcome
        welcomeScreen.style.display = 'none';

        // Add user message
        const userTime = formatTime(new Date());
        const userEl = createMessageElement('user', trimmed, userTime);
        messagesContainer.appendChild(userEl);
        conversationHistory.push({ role: 'user', content: trimmed, time: userTime });

        // Clear input
        messageInput.value = '';
        messageInput.style.height = 'auto';
        btnSend.disabled = true;
        scrollToBottom();

        // Show typing
        isTyping = true;
        typingIndicator.classList.add('visible');
        scrollToBottom();

        // Generate response with delay
        const delay = responseDelay + Math.random() * 600;
        await new Promise(resolve => setTimeout(resolve, delay));

        // Generate AI response
        const aiResponse = generateResponse(trimmed);
        const aiTime = formatTime(new Date());

        // Hide typing, show response
        typingIndicator.classList.remove('visible');
        isTyping = false;

        const aiEl = createMessageElement('assistant', aiResponse, aiTime);
        messagesContainer.appendChild(aiEl);
        conversationHistory.push({ role: 'assistant', content: aiResponse, time: aiTime });

        scrollToBottom();
        saveToStorage();
    }

    // ── LocalStorage ──
    function saveToStorage() {
        try {
            localStorage.setItem('focusmate_history', JSON.stringify(conversationHistory));
            localStorage.setItem('focusmate_system_prompt', systemPrompt);
            localStorage.setItem('focusmate_speed', responseDelay);
        } catch (e) {
            // Storage full or unavailable
        }
    }

    function loadFromStorage() {
        try {
            const history = localStorage.getItem('focusmate_history');
            const savedPrompt = localStorage.getItem('focusmate_system_prompt');
            const savedSpeed = localStorage.getItem('focusmate_speed');

            if (history) {
                conversationHistory = JSON.parse(history);
                conversationHistory.forEach(msg => {
                    const el = createMessageElement(msg.role, msg.content, msg.time);
                    el.style.animation = 'none'; // No animation for loaded messages
                    messagesContainer.appendChild(el);
                });
                updateWelcomeVisibility();
                setTimeout(scrollToBottom, 100);
            }

            if (savedPrompt) {
                systemPrompt = savedPrompt;
                systemPromptInput.value = savedPrompt;
            }

            if (savedSpeed) {
                responseDelay = parseInt(savedSpeed);
                responseSpeedSlider.value = responseDelay;
                speedValue.textContent = (responseDelay / 1000).toFixed(1) + 's';
            }
        } catch (e) {
            // Ignore
        }
    }

    // ── Clear Chat ──
    function clearChat() {
        conversationHistory = [];
        messagesContainer.innerHTML = '';
        updateWelcomeVisibility();
        saveToStorage();
        showToast('Chat cleared ✨');
    }

    // ── Export Chat ──
    function exportChat() {
        if (conversationHistory.length === 0) {
            showToast('No messages to export');
            return;
        }

        let text = '╔══════════════════════════════════════╗\n';
        text += '║      FocusMate AI — Chat Export       ║\n';
        text += '╚══════════════════════════════════════╝\n\n';
        text += `Exported: ${new Date().toLocaleString()}\n`;
        text += `Messages: ${conversationHistory.length}\n`;
        text += '─'.repeat(45) + '\n\n';

        conversationHistory.forEach(msg => {
            const label = msg.role === 'user' ? '👤 You' : '🤖 FocusMate AI';
            text += `[${msg.time}] ${label}:\n${msg.content}\n\n`;
        });

        text += '─'.repeat(45) + '\n';
        text += 'Powered by FocusMate AI | Built by Dhanush Varma\n';

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `focusmate-chat-${new Date().toISOString().slice(0, 10)}.txt`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Chat exported! 📄');
    }

    // ── Toast ──
    function showToast(message) {
        // Remove existing toast
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            toast.classList.add('visible');
        });

        setTimeout(() => {
            toast.classList.remove('visible');
            setTimeout(() => toast.remove(), 400);
        }, 2500);
    }

    // ── Settings ──
    function openSettings() {
        settingsPanel.classList.add('active');
        settingsOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeSettings() {
        settingsPanel.classList.remove('active');
        settingsOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    function saveSettings() {
        systemPrompt = systemPromptInput.value.trim();
        responseDelay = parseInt(responseSpeedSlider.value);
        saveToStorage();
        closeSettings();
        showToast('Settings saved! ⚙️');
    }

    // ── Auto-resize Textarea ──
    function autoResize(el) {
        el.style.height = 'auto';
        el.style.height = Math.min(el.scrollHeight, 120) + 'px';
    }

    // ── Event Listeners ──

    // Send
    btnSend.addEventListener('click', () => {
        sendMessage(messageInput.value);
    });

    // Enter to send, Shift+Enter for newline
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage(messageInput.value);
        }
    });

    // Auto-resize input
    messageInput.addEventListener('input', () => {
        autoResize(messageInput);
        btnSend.disabled = !messageInput.value.trim();
    });

    // Clear
    btnClear.addEventListener('click', () => {
        if (conversationHistory.length === 0) {
            showToast('Chat is already empty');
            return;
        }
        clearChat();
    });

    // Export
    btnExport.addEventListener('click', exportChat);

    // Settings
    btnSettings.addEventListener('click', openSettings);
    btnSettingsClose.addEventListener('click', closeSettings);
    settingsOverlay.addEventListener('click', closeSettings);
    btnSaveSettings.addEventListener('click', saveSettings);

    // Speed slider
    responseSpeedSlider.addEventListener('input', () => {
        const val = parseInt(responseSpeedSlider.value);
        speedValue.textContent = (val / 1000).toFixed(1) + 's';
    });

    // Preset chips
    document.querySelectorAll('.preset-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            systemPromptInput.value = chip.dataset.preset;
            // Visual feedback
            document.querySelectorAll('.preset-chip').forEach(c => c.style.borderColor = '');
            chip.style.borderColor = 'rgba(168, 85, 247, 0.6)';
        });
    });

    // Welcome chips
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            messageInput.value = chip.dataset.prompt;
            autoResize(messageInput);
            btnSend.disabled = false;
            messageInput.focus();
        });
    });

    // Keyboard shortcut — Escape closes settings
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && settingsPanel.classList.contains('active')) {
            closeSettings();
        }
    });

    // ── Initialize ──
    function init() {
        loadFromStorage();
        updateWelcomeVisibility();
        btnSend.disabled = true;
        messageInput.focus();
    }

    init();
})();
