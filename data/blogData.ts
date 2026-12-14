export type ContentBlock = 
    | { type: "paragraph"; text: string; }
    | { type: "heading"; text: string; level: 2 | 3 }
    | { type: "list"; items: string[] }
    | { type: "code"; code: string; language: string; filename?: string }

export type BlogPost ={
    slug: string;
    title: string;
    excerpt?: string;
    category: "announcement" | "thought" | "article";
    date: string;
    readTime: number;
    image: string;
    content: ContentBlock[];
};

export const blogPosts: BlogPost[] = [
    {
        slug: "hello-world",
        title: "First Blog post",
        category: "announcement",
        date: "2026-12-10",
        readTime: 2,
        image: "/images/blog/first-article.jpg",
        content: [
            { type: "paragraph", text: "First Post." },
            { type: "heading", text: "Hello World", level: 2 },
            { type: "paragraph", text: "This is a page dedicated to sharing my thoughts, opinions, problems I have encountered, and solutions. This is something I adopted from an amazing developer I look up to everyday." },
            { type: "heading", text: "What I'll write about", level: 3 },
            { type: "paragraph", text: "Mostly things I deal with everyday and problems that leave an impression." },
            { type: "heading", text: "A quick hello in code", level: 3 },
            { type: "paragraph", text: "Since this is a dev blog, here's how I'd introduce myself in TypeScript:" }, 
            { type: "code", code: `
                interface Developer {
                    name: string;
                    skills: string[];
                    currentRole: string;
                };

                const abdulwasiu: Developer = {
                    name: "Abdulwasiu Mufutau",
                    skills: ["TypeScript", "React", "Node.js", "Next.js", "Docker"],
                    currentRole: "Junior Full-stack Developer",
                };

                console.log("Hello from " + abdulwasiu.name + " !");
                `, language: "typescript" }
        ]
    },

    {
        slug: "same-animation-different-delays",
        title: "Same Animation, Different Delays, and a Lesson About AI",
        excerpt:
            "I only wanted two elements to animate the same way at different times. What I got was wasted hours, a priority rule I didn't know about, and a reminder that AI is just a tool.",
        category: "thought",
        date: "2026-12-13",
        readTime: 4,
        image: "/images/blog/second-article.jpg",
        content: [
            {
                type: "paragraph",
                text: "I was learning Motion for React and I wanted to give two elements the same animation but with different delays. Simple enough, right? That's what I thought too.",
            },
            {
                type: "paragraph",
                text: "The first half went well. I used variants, which let you describe an animation once, give each state a name and hand it to as many elements as you like. No copying and pasting the same values all over the place. I was feeling pretty good about myself.",
            },
            {
                type: "code",
                language: "tsx",
                filename: "Cards.tsx",
                code: `const fadeUp = {
            hidden: { opacity: 0, y: 20 },
            visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: 0.2 },
                },
            };`,
            },
            {
                type: "paragraph",
                text: "Then came the delays, and that's where I got stumped. Both elements were reading from the same variant, so both of them waited for exactly the same time. I needed one to come in first and the other to follow, and I couldn't figure out how to do that without writing a second variant that was almost a twin of the first.",
            },
            { type: "heading", level: 2, text: "Asking the know-it-all" },
            {
                type: "paragraph",
                text: "So I decided to ask for help from the seemingly know-it-all AI. It told me to add a new transition at the component level. It sounded reasonable, and it said it with so much confidence that I didn't think twice.",
            },
            {
                type: "code",
                language: "tsx",
                filename: "Cards.tsx",
                code: `<motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.6 }} // ignored, the variant has its own transition
            />`,
            },
            {
                type: "paragraph",
                text: "I tried it and nothing behaved the way I expected. I went back, explained the problem, got a new suggestion and tried that too. Then again. It only kept on changing values and properties, a different number here, an extra property there, and every answer arrived as if it was surely the one.",
            },
            {
                type: "paragraph",
                text: "Before I knew it, I had wasted time and energy looking for the solution to something so little. The annoying part was that I wasn't even learning anything. I was copying, pasting, refreshing the browser and hoping. If it had worked by accident, I still wouldn't have known why.",
            },
            { type: "heading", level: 2, text: "Going the traditional way" },
            {
                type: "paragraph",
                text: "I decided to quit being lazy and work this out the traditional way, with Stack Overflow. I typed my problem into the search bar and guess what? I got the cause and the solution from another AI!",
            },
            {
                type: "paragraph",
                text: "I had to laugh. I ran away from one AI and ran straight into another. The difference was that this time the answer explained why my code was misbehaving, and that was the piece I had been missing all along.",
            },
            { type: "heading", level: 2, text: "What was actually wrong" },
            {
                type: "paragraph",
                text: "There is an order of priority when it comes to transitions. In my case, it came down to this:",
            },
            {
                type: "list",
                items: [
                    "A transition defined inside a variant wins.",
                    "The transition prop on the component is only the fallback, used when the variant doesn't bring its own.",
                ],
            },
            {
                type: "paragraph",
                text: "States such as hover or visible can each carry their own transition, and when they do, that's what gets used. So my component-level delay never stood a chance. The variant already had a transition, and it was quietly overruling everything I added outside it. No amount of changing numbers was going to fix that.",
            },
            { type: "heading", level: 2, text: "The fix" },
            {
                type: "paragraph",
                text: "The solution was dynamic variants with the custom prop. Instead of writing the variant as a fixed object, you write it as a function. Whatever you pass to custom on the element gets handed to that function, so each element can ask for its own delay while sharing the same animation.",
            },
            {
                type: "code",
                language: "tsx",
                filename: "Cards.tsx",
                code: `import { motion } from "motion/react";

            const fadeUp = {
            hidden: { opacity: 0, y: 20 },
            visible: (delay: number) => ({
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay },
            }),
            };

            export function Cards() {
            return (
                <>
                <motion.div custom={0.2} variants={fadeUp} initial="hidden" animate="visible">
                    First card
                </motion.div>
                <motion.div custom={0.6} variants={fadeUp} initial="hidden" animate="visible">
                    Second card
                </motion.div>
                </>
            );
            }`,
            },
            {
                type: "paragraph",
                text: "That was it. One variant, two elements, two delays. All that stress for a function and a prop.",
            },
            { type: "heading", level: 2, text: "The other thing I learnt" },
            {
                type: "paragraph",
                text: "That day I learnt something else apart from the answer I was looking for: AI is powerful, but in the end it's just a tool. It can point you in the right direction, and it can also walk you round in circles while sounding very sure of itself.",
            },
            {
                type: "paragraph",
                text: "I'm not going to stop using it. That would be like throwing away a hammer because I hit my thumb. But when the second or third suggestion is just the first one wearing a different shirt, I'll take that as my cue to stop, read about how the thing actually works and then ask better questions. The thinking is still my job.",
            },
        ],
        },

        {
    slug: "my-journey-as-a-web-developer",
    title: "My Journey as a Web Developer",
    excerpt:
        "From printing my name in Python on my mum’s laptop to learning how to build without anyone holding my hand.",
    category: "thought",
    date: "2026-12-14",
    readTime: 4,
    image: "/images/blog/developer-journey.jpg",
    content: [
        { type: "heading", level: 2, text: "My mum’s laptop" },
        {
        type: "paragraph",
        text: "The first time I came across code, I was in junior secondary school. I was surfing YouTube on my mum’s laptop, looking for something to watch, when I saw a Python tutorial for beginners. I can’t remember the name of the channel anymore, but it was a man and a woman talking, and something they said piqued my interest.",
        },
        {
        type: "paragraph",
        text: "The tutorial was about two hours long, and I don’t think I got to the 20th minute before I exhausted my childish curiosity lol. I did learn how to print my name, though. I had no idea what to use that knowledge for, but I was excited. I could make a computer do something by following a series of rather complicated instructions and technical jargon (stuff I like *laughs*). I was ready to show it off to a friend like I was some genius. I never got the chance.",
        },
        { type: "heading", level: 2, text: "The cool weird guy" },
        {
        type: "paragraph",
        text: "Fast forward to 2022, my first year at university. I met this cool, weird guy, Sherifdeen Adebayo, who was always in front of his laptop, typing away and tinkering. I got closer to him, and that was how I was reconciled with my long-lost ingenuity, this time in another language. I finally understood what that half-finished YouTube tutorial was for.",
        },
        {
        type: "paragraph",
        text: "He introduced me to the world of development, the really cool stuff you can do with it and how much our world revolves around websites, apps and programs that somebody had to build. He rekindled an ember in me. Communicating with computers and getting them to do what you want sounded almost like magic, and I didn’t mind the jargon as long as there was a system built to understand it.",
        },
        {
        type: "paragraph",
        text: "I told him I wanted to learn. This amazing developer turned out to be my mentor to this day, but school and his schedule didn’t let us begin immediately. Still, I sat beside him a few times while he coded, a seat mostly occupied by the ladies. I guess that’s a plus for being the cool tech guy in the faculty.",
        },
        { type: "heading", level: 2, text: "Google Meet at 11 p.m." },
        {
        type: "paragraph",
        text: "We were in the same faculty but, unfortunately for me, different departments. In my sophomore year my department moved to another campus, and I thought I’d been cut off from my ingenuity again. That was when he said that if I was serious about learning, distance was not a barrier. We could meet every night on Google Meet at around 11, once his day was done. Just like that, my development journey officially started.",
        },
        {
        type: "paragraph",
        text: "I started together with a couple of friends, and we sliced through SoloLearn like a knife through butter. Our little challenges were how to balance school with this new commitment and how to impress Sherif. Man, the beginning was fun. Sometimes I wish we could go back to those HTML days :D",
        },
        {
        type: "paragraph",
        text: "Then we moved to freeCodeCamp. The assignments got tougher and our meetings became inconsistent, sometimes because of our tutor’s schedule but mostly because my mates and I didn’t show up regularly. In one of those meetings, Sherif said this was still the beginning. In a year, we’d see who was here to pass time, out of curiosity or because “Google says this is a high-paying skill, let me venture into it”, and who was actually ready to be a developer.",
        },
        {
        type: "paragraph",
        text: "To cut a long story short, every single one of us fell into the first group, me included. There was a phase when I got distracted by Web3 and saw it as an easier way to make money than spending hours that add up to years honing a skill before you can earn. The meetings eventually stopped, and I think we made our amiable tutor stop accepting students.",
        },
        { type: "heading", level: 2, text: "Coming back" },
        {
        type: "paragraph",
        text: "After I found my reasons and determination again, I went to Sherif, explained my plight and asked him to continue tutoring me. He refused. He said that if I was truly ready to make this skill mine, I had to work harder and do things myself. The only help he promised was sending me resources and stepping in when I hit a serious code block. The rest was left to me.",
        },
        {
        type: "paragraph",
        text: "At first I was down and didn’t know if I could do it, but I ventured, it got easier, and I learnt and learnt:",
        },
        {
        type: "list",
        items: [
            "freeCodeCamp, again",
            "Advanced JavaScript and ES6 on Pirple",
            "A Node.js and Express course",
            "Software development with Developete on Udemy",
            "The complete web development course by Angela Yu on Udemy, which is how I met my second tutor, though not in person",
        ],
        },
        {
        type: "paragraph",
        text: "Those times were honestly challenging. The concepts got harder, everything was advanced, and there was always a new technology or language to keep up with. The real test was staying consistent, disciplined and patient enough to learn until I could start earning.",
        },
        { type: "paragraph", text: "A few things kept me going:" },
        {
        type: "list",
        items: [
            "I had a lot of interest in tech and software.",
            "The satisfaction of solving a real-life problem or bringing an idea to life was unmatched.",
            "I wanted to prove to myself that I could finish something I started, even though I now realise it never really ends.",
            "I didn’t want to disappoint my tutor by chickening out again.",
        ],
        },
        { type: "heading", level: 2, text: "Without the guiding hand" },
        {
        type: "paragraph",
        text: "Angela taught me a lot about being a developer, both the programming languages and the habits. After her course I was supposed to be ready. Instead, I fell into a stage of despair. Without those strong hands laying everything out in steps, I felt like a noob again, empty upstairs.",
        },
        {
        type: "paragraph",
        text: "Sherif was there to support me and show me how to work without a guiding hand, using documentation and my search bar. So now it’s new tutorials, new skills and plenty of reading. The learning never really ends, and the journey continues...",
        },
    ],
    },

];