"use client";

import { useEffect, useMemo, useState } from "react";

type ScaleId =
  | "horizon"
  | "lens"
  | "impulse"
  | "bridge"
  | "framework"
  | "radar"
  | "workshop"
  | "traction"
  | "trail"
  | "voice"
  | "support"
  | "tuning";

type Option = { text: string; scale: ScaleId };
type Question = { section: string; prompt: string; options: Option[] };

const SCALE_ORDER: ScaleId[] = [
  "horizon",
  "lens",
  "impulse",
  "bridge",
  "framework",
  "radar",
  "workshop",
  "traction",
  "trail",
  "voice",
  "support",
  "tuning",
];

const SCALES: Record<
  ScaleId,
  {
    name: string;
    essence: string;
    strength: string;
    blind: string;
    color: string;
  }
> = {
  horizon: {
    name: "Horizon",
    essence: "Seeing what’s ahead and setting a direction",
    strength: "You connect the next step to the bigger picture and remind people why the work matters.",
    blind: "The long-term vision can feel clearer than immediate constraints or the day-to-day work it takes to get there.",
    color: "#f06445",
  },
  lens: {
    name: "Lens",
    essence: "Investigating, asking questions, and grounding decisions in evidence",
    strength: "You spot gaps in understanding, ask precise questions, and help people avoid costly snap judgments.",
    blind: "Looking for one more piece of evidence can delay a decision you’re ready to make.",
    color: "#3276c8",
  },
  impulse: {
    name: "Impulse",
    essence: "Getting things moving and turning intentions into action",
    strength: "You build momentum quickly and help others get unstuck.",
    blind: "Moving fast can leave too little time to get everyone on board, check risks, or see whether the team is ready.",
    color: "#e64968",
  },
  bridge: {
    name: "Bridge",
    essence: "Connecting people, interests, and opportunities",
    strength: "You notice where people could help each other and bring them together to collaborate.",
    blind: "Trying to keep everyone connected can lead you to put off a difficult conversation.",
    color: "#8d64c8",
  },
  framework: {
    name: "Framework",
    essence: "Bringing structure to complex situations",
    strength: "You turn messy work into clear steps, roles, and guidelines that people can rely on.",
    blind: "Once a system is in place, an unexpected change of course can feel harder than it needs to.",
    color: "#4f6b70",
  },
  radar: {
    name: "Radar",
    essence: "Picking up on the mood and unspoken cues",
    strength: "You notice emotional shifts early and pick up on what people leave unsaid.",
    blind: "Being sensitive to the mood can make it easy to take other people’s tension personally.",
    color: "#1d9a88",
  },
  workshop: {
    name: "Workshop",
    essence: "Giving ideas a distinctive form",
    strength: "You think by making things and turn abstract ideas into something tangible and original.",
    blind: "The appeal of a new approach can draw you away from refining a solution that already works.",
    color: "#da8b19",
  },
  traction: {
    name: "Traction",
    essence: "Keeping up the pace and seeing things through",
    strength: "People can count on you to take responsibility, stick with the work, and finish what you start.",
    blind: "Carrying the load can make it harder to notice when you’re tired or when the goal itself needs a rethink.",
    color: "#364e9c",
  },
  trail: {
    name: "Trail",
    essence: "Finding new paths through experimentation",
    strength: "You’re comfortable with the unknown and discover options that a set of instructions would never reveal.",
    blind: "Novelty can be more appealing than the repetition it takes to get reliable results.",
    color: "#5c9d42",
  },
  voice: {
    name: "Voice",
    essence: "Finding the right words and drawing people into an idea",
    strength: "You make complex ideas easy to understand, hold people’s attention, and help ideas get heard.",
    blind: "A strong turn of phrase can make an idea sound more convincing than the evidence warrants.",
    color: "#c04d97",
  },
  support: {
    name: "Support",
    essence: "Helping people feel safe and giving them room to grow",
    strength: "You make it easier for people to recover, ask for help, and take a next step that feels right for them.",
    blind: "Taking care of others can quietly push your own boundaries aside.",
    color: "#b16b47",
  },
  tuning: {
    name: "Tuning Fork",
    essence: "Recognizing quality and holding work to a standard",
    strength: "You catch inconsistencies, make sure the pieces fit together, and improve the finished work.",
    blind: "A high bar can make it hard to share a rough draft or overlook small imperfections.",
    color: "#697689",
  },
};

const QUESTIONS: Question[] = [
  {
    section: "Getting started",
    prompt: "You have complete freedom to start a new project. What do you do first?",
    options: [
      { text: "Picture the outcome I’d like to work toward", scale: "horizon" },
      { text: "Gather materials and find out what’s already known", scale: "lens" },
      { text: "Set out the stages, roles, and main constraints", scale: "framework" },
      { text: "Try out the part I know least about", scale: "trail" },
    ],
  },
  {
    section: "Getting started",
    prompt: "A meeting hits a dead end. What’s your first instinct?",
    options: [
      { text: "Clarify the facts and separate them from assumptions", scale: "lens" },
      { text: "Suggest one step we can take right now", scale: "impulse" },
      { text: "Name the tension everyone is avoiding", scale: "radar" },
      { text: "Put the main point into clearer words", scale: "voice" },
    ],
  },
  {
    section: "Getting started",
    prompt: "A colleague brings you a rough idea. What do you feel drawn to do?",
    options: [
      { text: "Help them run a first test and keep the discussion short", scale: "impulse" },
      { text: "Introduce them to people who could strengthen the idea", scale: "bridge" },
      { text: "Turn the idea into a quick prototype", scale: "workshop" },
      { text: "Ask what kind of support would be most helpful right now", scale: "support" },
    ],
  },
  {
    section: "Getting started",
    prompt: "A major deadline is a week away, and there’s still a lot to do. What are you most likely to do?",
    options: [
      { text: "Coordinate with people and sort out gaps in the handoffs", scale: "bridge" },
      { text: "Rework the plan and identify which steps have to happen on time", scale: "framework" },
      { text: "Take on a key share of the work and keep up the pace", scale: "traction" },
      { text: "Decide which quality standards we need to protect even under pressure", scale: "tuning" },
    ],
  },
  {
    section: "Getting started",
    prompt: "You have a day to explore a city you don’t know. How do you choose where to go?",
    options: [
      { text: "Plan an efficient route so I can fit everything in", scale: "framework" },
      { text: "Go somewhere with the kind of atmosphere I’m looking for", scale: "radar" },
      { text: "Turn into a neighborhood I know almost nothing about", scale: "trail" },
      { text: "Pick a place that looks like it’ll be memorable", scale: "horizon" },
    ],
  },
  {
    section: "Getting started",
    prompt: "What do you usually do after a talk that makes an impression on you?",
    options: [
      { text: "Remember the speaker’s tone and how the audience reacted", scale: "radar" },
      { text: "Feel like making something of my own inspired by what I heard", scale: "workshop" },
      { text: "Tell someone else about the main idea", scale: "voice" },
      { text: "Look up the sources and dig deeper into the topic", scale: "lens" },
    ],
  },
  {
    section: "Getting started",
    prompt: "The team is tired and running out of energy. What comes naturally to you?",
    options: [
      { text: "Suggest a new way of working to bring some life back to the project", scale: "workshop" },
      { text: "Clear the backlog so the team can feel it’s making progress again", scale: "traction" },
      { text: "Take some work off people’s plates so they can recover", scale: "support" },
      { text: "Kick off a short push with a visible result", scale: "impulse" },
    ],
  },
  {
    section: "Getting started",
    prompt: "Which role would you take on in a new project without much thought?",
    options: [
      { text: "The person who keeps up the pace and sees things through", scale: "traction" },
      { text: "The person who tries out unexplored approaches", scale: "trail" },
      { text: "The person who makes sure the pieces fit together and the work meets the standard", scale: "tuning" },
      { text: "The person who brings the right people together", scale: "bridge" },
    ],
  },
  {
    section: "Focus",
    prompt: "Plans change suddenly. What helps you adjust fastest?",
    options: [
      { text: "See the change as a chance to try a different route", scale: "trail" },
      { text: "Explain the new situation to everyone in plain language", scale: "voice" },
      { text: "Build a new picture of where we’re headed", scale: "horizon" },
      { text: "Update the process, deadlines, and dependencies", scale: "framework" },
    ],
  },
  {
    section: "Focus",
    prompt: "You need to reach an agreement with someone you find difficult to work with. What do you rely on?",
    options: [
      { text: "Find the words that get to the heart of the issue", scale: "voice" },
      { text: "Give them time to explain and hear them out respectfully", scale: "support" },
      { text: "Look at the evidence behind their position", scale: "lens" },
      { text: "Pick up on what’s bothering them most", scale: "radar" },
    ],
  },
  {
    section: "Focus",
    prompt: "The work is almost ready. What’s your first instinct?",
    options: [
      { text: "Check that everyone involved has the support they need", scale: "support" },
      { text: "Bring the details up to a consistent standard", scale: "tuning" },
      { text: "Release it now and see how people actually respond", scale: "impulse" },
      { text: "Add a detail that makes it stand out", scale: "workshop" },
    ],
  },
  {
    section: "Focus",
    prompt: "What helps you feel calmer during a difficult project?",
    options: [
      { text: "Knowing the work has been done well", scale: "tuning" },
      { text: "Having a clear sense of where we’re headed", scale: "horizon" },
      { text: "Having people I can share the work with", scale: "bridge" },
      { text: "Seeing that a few tasks are already finished", scale: "traction" },
    ],
  },
  {
    section: "Focus",
    prompt: "A new idea comes to you late at night. What do you jot down?",
    options: [
      { text: "Why the idea could matter in the future", scale: "horizon" },
      { text: "The smallest step I could take tomorrow to get it started", scale: "impulse" },
      { text: "How it feels physically and emotionally", scale: "radar" },
      { text: "One sentence that brings the idea to life", scale: "voice" },
    ],
  },
  {
    section: "Focus",
    prompt: "You’ve just joined a new group. What do you do first?",
    options: [
      { text: "Observe who knows what and how the group works", scale: "lens" },
      { text: "Introduce people who have interests in common", scale: "bridge" },
      { text: "Suggest doing something together to help everyone settle in", scale: "workshop" },
      { text: "Help people feel comfortable being themselves", scale: "support" },
    ],
  },
  {
    section: "Focus",
    prompt: "You get a messy request with no clear outcome. What do you do?",
    options: [
      { text: "Clarify the next action and get started", scale: "impulse" },
      { text: "Turn the request into a brief with a defined scope and clear stages", scale: "framework" },
      { text: "Take on the hardest part and make progress on it", scale: "traction" },
      { text: "Define how we’ll tell whether the result is good", scale: "tuning" },
    ],
  },
  {
    section: "People",
    prompt: "Two coworkers are in conflict. What’s your first move?",
    options: [
      { text: "Get them talking directly to rebuild the relationship", scale: "bridge" },
      { text: "Try to understand the feelings behind their positions", scale: "radar" },
      { text: "Look for a third option they haven’t discussed yet", scale: "trail" },
      { text: "Bring the conversation back to their common goal", scale: "horizon" },
    ],
  },
  {
    section: "People",
    prompt: "You have a free hour with nothing scheduled. What do you feel like doing?",
    options: [
      { text: "Organize my notes or tidy up a process", scale: "framework" },
      { text: "Make a quick sketch, write something short, or build a small prototype", scale: "workshop" },
      { text: "Write down a thought I’d like to share", scale: "voice" },
      { text: "Look into a topic I’ve been putting off", scale: "lens" },
    ],
  },
  {
    section: "People",
    prompt: "You need to make a decision, but things are still unclear. What are you most likely to do?",
    options: [
      { text: "Pay attention to how I feel about each option", scale: "radar" },
      { text: "Make a choice and take responsibility for moving it forward", scale: "traction" },
      { text: "Think about how the decision will affect people", scale: "support" },
      { text: "Run a quick test to get feedback", scale: "impulse" },
    ],
  },
  {
    section: "People",
    prompt: "You’re absorbed in a book. What tends to happen next?",
    options: [
      { text: "Turn my notes into something of my own", scale: "workshop" },
      { text: "Follow an unexpected lead into a related topic", scale: "trail" },
      { text: "Look closely at how well the arguments fit together", scale: "tuning" },
      { text: "Find someone to talk it over with", scale: "bridge" },
    ],
  },
  {
    section: "People",
    prompt: "At a large public event, what do you usually do?",
    options: [
      { text: "Pitch in with whatever needs doing to make the event happen", scale: "traction" },
      { text: "Join a conversation or speak up", scale: "voice" },
      { text: "Spot an opportunity that goes beyond the event itself", scale: "horizon" },
      { text: "Make sure the different parts of the program work well together", scale: "framework" },
    ],
  },
  {
    section: "People",
    prompt: "A client says, “This isn’t quite right,” but can’t explain why. What do you do?",
    options: [
      { text: "Offer a very different option for comparison", scale: "trail" },
      { text: "Calmly ask what disappointed them", scale: "support" },
      { text: "Ask for examples and clarify how they’d judge the result", scale: "lens" },
      { text: "Listen to their tone for a reason they might be leaving unsaid", scale: "radar" },
    ],
  },
  {
    section: "People",
    prompt: "How do you usually explain a complex topic?",
    options: [
      { text: "Find a metaphor or tell a story", scale: "voice" },
      { text: "Choose the most precise definitions", scale: "tuning" },
      { text: "Show how it works in practice right away", scale: "impulse" },
      { text: "Draw a model or make a visual example", scale: "workshop" },
    ],
  },
  {
    section: "Decisions",
    prompt: "Someone close to you is starting an ambitious project. How are you most helpful?",
    options: [
      { text: "Offer steady emotional and practical support", scale: "support" },
      { text: "Help them see what the project could become", scale: "horizon" },
      { text: "Introduce them to the right people", scale: "bridge" },
      { text: "Help them reach their first major milestone", scale: "traction" },
    ],
  },
  {
    section: "Decisions",
    prompt: "What makes a week feel especially good to you?",
    options: [
      { text: "I did something really well", scale: "tuning" },
      { text: "I learned something that changed how I see a topic", scale: "lens" },
      { text: "Things ran smoothly and stayed organized", scale: "framework" },
      { text: "Something new and unexpected happened", scale: "trail" },
    ],
  },
  {
    section: "Decisions",
    prompt: "You have two good offers. What tips the balance?",
    options: [
      { text: "Which one could have a bigger impact on my long-term direction", scale: "horizon" },
      { text: "Who I’d be working with and what the environment would be like", scale: "bridge" },
      { text: "Where I’d have more chances to create things and work hands-on", scale: "workshop" },
      { text: "Where I’d have enough stability and room to look after myself", scale: "support" },
    ],
  },
  {
    section: "Decisions",
    prompt: "Your team is planning the month ahead. What do you contribute?",
    options: [
      { text: "Bring data and check the assumptions we’re starting with", scale: "lens" },
      { text: "Map out what depends on what and the order things need to happen in", scale: "framework" },
      { text: "Agree on concrete commitments and deadlines", scale: "traction" },
      { text: "Agree on a minimum standard we’ll all stick to", scale: "tuning" },
    ],
  },
  {
    section: "Decisions",
    prompt: "An important piece of work has been stalled for a while. How do you get it moving?",
    options: [
      { text: "Take a small action to get things started again", scale: "impulse" },
      { text: "Try to sense what’s really holding people back", scale: "radar" },
      { text: "Change direction and try another route", scale: "trail" },
      { text: "Use the pause to get clearer about where we’re headed", scale: "horizon" },
    ],
  },
  {
    section: "Decisions",
    prompt: "You’re looking at a confusing document written by several people. What do you do?",
    options: [
      { text: "Bring the authors together to agree on a shared version", scale: "bridge" },
      { text: "Rethink how the whole thing is presented", scale: "workshop" },
      { text: "Rewrite it so the main idea is easy to follow", scale: "voice" },
      { text: "Check the facts, sources, and reasoning", scale: "lens" },
    ],
  },
  {
    section: "Uncertainty",
    prompt: "You want to make a new habit stick. What would you count on?",
    options: [
      { text: "A simple routine and a regular slot in my schedule", scale: "framework" },
      { text: "An unbroken streak of small wins", scale: "traction" },
      { text: "Someone I can give and get support from", scale: "support" },
      { text: "Taking a very small first step today", scale: "impulse" },
    ],
  },
  {
    section: "Uncertainty",
    prompt: "You get feedback that stings. What do you do first?",
    options: [
      { text: "Take time to understand my emotional reaction", scale: "radar" },
      { text: "Try out the advice in a new experiment", scale: "trail" },
      { text: "Identify something specific I could improve", scale: "tuning" },
      { text: "Ask the person to talk me through what they meant", scale: "bridge" },
    ],
  },
  {
    section: "Uncertainty",
    prompt: "You’re staring at a blank page. What’s easiest to start with?",
    options: [
      { text: "Make a rough first version", scale: "workshop" },
      { text: "Come up with a title or an opening line", scale: "voice" },
      { text: "Decide what the work is for", scale: "horizon" },
      { text: "Choose a layout, structure, or format", scale: "framework" },
    ],
  },
  {
    section: "Uncertainty",
    prompt: "What feels most rewarding after a successful team project?",
    options: [
      { text: "The measurable result we achieved", scale: "traction" },
      { text: "Seeing people grow and come into their own", scale: "support" },
      { text: "What we learned that we can put to use next time", scale: "lens" },
      { text: "The energy we created together", scale: "radar" },
    ],
  },
  {
    section: "Uncertainty",
    prompt: "You’re planning a short trip. What sounds most appealing?",
    options: [
      { text: "Leave room to decide as I go", scale: "trail" },
      { text: "Put together a short, carefully planned itinerary", scale: "tuning" },
      { text: "Book a ticket while I’m still excited about going", scale: "impulse" },
      { text: "Find a creative way to capture the experience", scale: "workshop" },
    ],
  },
  {
    section: "Uncertainty",
    prompt: "You have an important presentation coming up. What will make it effective?",
    options: [
      { text: "A story that’s easy to remember", scale: "voice" },
      { text: "A clear picture of what could be possible for the audience", scale: "horizon" },
      { text: "A good understanding of what each group cares about", scale: "bridge" },
      { text: "A clear next step at the end", scale: "traction" },
    ],
  },
  {
    section: "Uncertainty",
    prompt: "Someone on the team makes a noticeable mistake. What’s your first thought?",
    options: [
      { text: "How can I help them recover and learn from it?", scale: "support" },
      { text: "What actually caused the mistake?", scale: "lens" },
      { text: "How could we change the process so it doesn’t happen again?", scale: "framework" },
      { text: "Did the mistake open up an option we hadn’t considered?", scale: "trail" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "You have too many ideas. How do you pick one?",
    options: [
      { text: "Rule out anything that falls short of my quality standards", scale: "tuning" },
      { text: "Pick one I can get started on right now", scale: "impulse" },
      { text: "Notice which idea I feel most energized by", scale: "radar" },
      { text: "Say the ideas out loud and listen for the one that lands", scale: "voice" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "A new quarter is starting. What sets the tone for your work?",
    options: [
      { text: "An overarching theme and a clear picture of what’s ahead", scale: "horizon" },
      { text: "A clear system for setting and reviewing goals", scale: "framework" },
      { text: "A concrete result to work toward", scale: "traction" },
      { text: "A clear standard for what counts as good work", scale: "tuning" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "You get a new digital tool. How do you learn to use it?",
    options: [
      { text: "Read the documentation and compare what it can do", scale: "lens" },
      { text: "Pay attention to how easy and natural it feels to use", scale: "radar" },
      { text: "Click around and see what it can handle", scale: "trail" },
      { text: "Imagine what I can do now that I couldn’t before", scale: "horizon" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "A group falls silent while everyone waits for someone to begin. What are you most likely to do?",
    options: [
      { text: "Make the first move to get things going", scale: "impulse" },
      { text: "Suggest a short activity we can do together", scale: "workshop" },
      { text: "Ask a question people will want to answer", scale: "voice" },
      { text: "Find out what information the group is missing", scale: "lens" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "A friend isn’t sure whether to start something important. What do you do?",
    options: [
      { text: "Help them see which people and resources they can draw on", scale: "bridge" },
      { text: "Work out the next three steps together", scale: "traction" },
      { text: "Be there for them and give them time to decide", scale: "support" },
      { text: "Suggest testing the idea within the next day", scale: "impulse" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "You’re designing a complex service. What do you notice first?",
    options: [
      { text: "How the parts fit together and how people move between them", scale: "framework" },
      { text: "Unusual scenarios and edge cases", scale: "trail" },
      { text: "Inconsistencies and details that lower the quality", scale: "tuning" },
      { text: "How the people involved relate to each other and what they expect", scale: "bridge" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "After a difficult project, what matters most to you?",
    options: [
      { text: "Understand how the project left me feeling", scale: "radar" },
      { text: "Turn the experience into a story I can share", scale: "voice" },
      { text: "Use the experience to shape what I do next", scale: "horizon" },
      { text: "Review what happened and update how we work", scale: "framework" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "You’re leading a group discussion. What do you pay most attention to?",
    options: [
      { text: "Turning people’s ideas into a visual model everyone can use", scale: "workshop" },
      { text: "Making sure quieter participants have room to speak", scale: "support" },
      { text: "Making sure the conclusions are grounded in evidence", scale: "lens" },
      { text: "Keeping the group’s energy up", scale: "radar" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "A deadline is unexpectedly moved up. What do you do?",
    options: [
      { text: "Focus and push the work through to completion", scale: "traction" },
      { text: "Protect the few quality standards that matter most", scale: "tuning" },
      { text: "Start right away on whatever I can move forward", scale: "impulse" },
      { text: "Find a creative way to reduce the scope while keeping the core idea", scale: "workshop" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "What does your ideal day off look like?",
    options: [
      { text: "Go somewhere I’ve never been", scale: "trail" },
      { text: "Think about the future and decide where I want to head", scale: "horizon" },
      { text: "Spend time with people I’d like to bring together", scale: "bridge" },
      { text: "Finally finish something I’ve been putting off", scale: "traction" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "An idea needs other people’s support. What do you strengthen?",
    options: [
      { text: "The wording, so people remember it", scale: "voice" },
      { text: "The evidence and the claims others can verify", scale: "lens" },
      { text: "The plan, so it’s clear and realistic", scale: "framework" },
      { text: "The way I show the idea, with an unexpected demonstration", scale: "trail" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "A coworker looks overloaded but says they’re fine. What do you do?",
    options: [
      { text: "Offer specific help and let them decide whether to accept it", scale: "support" },
      { text: "Remove one obstacle right away", scale: "impulse" },
      { text: "Gently say what I’m picking up on", scale: "radar" },
      { text: "Help them put their boundaries into words for others", scale: "voice" },
    ],
  },
  {
    section: "Rhythm",
    prompt: "You’re about to share an important piece of work. What do you do one last time?",
    options: [
      { text: "Check that the whole thing holds together and fix any weak spots", scale: "tuning" },
      { text: "Ask someone with a different perspective to take a look", scale: "bridge" },
      { text: "Add one detail that makes it feel like my own", scale: "workshop" },
      { text: "Consider how it will feel to the people seeing it", scale: "support" },
    ],
  },
];

const STORAGE_KEY = "hos-beta-progress-v1";
const optionLetters = ["A", "B", "C", "D"];

function calculateProfile(answers: Record<number, number>) {
  const scores = Object.fromEntries(SCALE_ORDER.map((id) => [id, 0])) as Record<ScaleId, number>;
  QUESTIONS.forEach((question, index) => {
    const answer = answers[index];
    if (answer !== undefined) scores[question.options[answer].scale] += 1;
  });

  const values = Object.values(scores);
  const min = Math.min(...values);
  const max = Math.max(...values);
  return SCALE_ORDER.map((id) => {
    const relative = max === min ? 72 : 54 + ((scores[id] - min) / (max - min)) * 42;
    return { id, score: scores[id], percent: Math.round(relative), ...SCALES[id] };
  }).sort((a, b) => b.score - a.score || SCALE_ORDER.indexOf(a.id) - SCALE_ORDER.indexOf(b.id));
}

export default function Home() {
  const [screen, setScreen] = useState<"intro" | "quiz" | "results">("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [notice, setNotice] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { answers?: Record<number, number>; current?: number };
        setAnswers(parsed.answers ?? {});
        setCurrent(Math.min(parsed.current ?? 0, QUESTIONS.length - 1));
      }
    } catch {
      // A private browser session can disable storage; the test still works.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers, current }));
    } catch {
      // Keep the in-memory session when storage is unavailable.
    }
  }, [answers, current, ready]);

  useEffect(() => {
    if (screen !== "quiz") return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (["1", "2", "3", "4"].includes(event.key)) {
        setAnswers((previous) => ({ ...previous, [current]: Number(event.key) - 1 }));
      }
      if (event.key === "ArrowLeft" && current > 0) setCurrent((value) => value - 1);
      if (event.key === "ArrowRight" && answers[current] !== undefined) {
        if (current === QUESTIONS.length - 1) setScreen("results");
        else setCurrent((value) => value + 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [screen, current, answers]);

  const profile = useMemo(() => calculateProfile(answers), [answers]);
  const answeredCount = Object.keys(answers).length;
  const question = QUESTIONS[current];

  const showNotice = (message: string) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2400);
  };

  const shareTest = async () => {
    const url = `${window.location.origin}${window.location.pathname}`;
    const shareData = {
      title: "Human Operating System (Beta)",
      text: "Explore how you naturally think, act, and connect with others through 48 everyday situations.",
      url,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        showNotice("Share link ready");
      } else {
        await navigator.clipboard.writeText(url);
        showNotice("Link copied");
      }
    } catch (error) {
      if ((error as Error).name !== "AbortError") showNotice("Couldn’t share the link");
    }
  };

  const copyProfile = async () => {
    const top = profile.slice(0, 5);
    const text = [
      "My Human Operating System profile (beta)",
      ...top.map((item, index) => `${index + 1}. ${item.name} — ${item.percent}%`),
      "",
      `${window.location.origin}${window.location.pathname}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showNotice("Profile copied");
    } catch {
      showNotice("Couldn’t copy your profile");
    }
  };

  const resetTest = () => {
    setAnswers({});
    setCurrent(0);
    setScreen("intro");
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Nothing else to reset.
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goForward = () => {
    if (answers[current] === undefined) return;
    if (current === QUESTIONS.length - 1) {
      setScreen("results");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setCurrent((value) => value + 1);
    }
  };

  return (
    <main className={`app-shell screen-${screen}`}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <button className="brand" onClick={() => setScreen("intro")} aria-label="Home">
          <span className="brand-mark">H/OS</span>
          <span className="brand-beta">beta</span>
        </button>
        <button className="share-button" onClick={shareTest}>
          <span aria-hidden="true">↗</span>
          Share the test
        </button>
      </header>

      {screen === "intro" && (
        <section className="intro" aria-labelledby="intro-title">
          <div className="eyebrow">Self-reflection test · 12 scales</div>
          <h1 id="intro-title">
            How does your{" "}
            <br />inner system work?
          </h1>
          <p className="intro-copy">
            Explore how you naturally think, get things started, create, and work with others
            through 48 everyday situations.
          </p>

          <div className="intro-actions">
            <button
              className="primary-button"
              onClick={() => {
                setScreen(answeredCount === QUESTIONS.length ? "results" : "quiz");
                window.scrollTo({ top: 0 });
              }}
            >
              {answeredCount === QUESTIONS.length
                ? "View my profile"
                : answeredCount > 0
                  ? `Continue · ${answeredCount}/48`
                  : "Start the test"}
              <span aria-hidden="true">→</span>
            </button>
            <span className="time-note">About 9 minutes · No sign-up</span>
          </div>

          <div className="intro-grid">
            <article>
              <span>01</span>
              <h2>Answer honestly</h2>
              <p>Choose the option that best reflects what you usually do in real life.</p>
            </article>
            <article>
              <span>02</span>
              <h2>Trust your first instinct</h2>
              <p>Each question is about what you naturally prioritize. There’s no right answer.</p>
            </article>
            <article>
              <span>03</span>
              <h2>See your profile</h2>
              <p>Get your scores across 12 scales, your top two patterns, and a summary of strengths and blind spots.</p>
            </article>
          </div>

          <p className="beta-note">
            H/OS is an independent beta designed for self-reflection. It has not been clinically
            or psychometrically validated.
          </p>
        </section>
      )}

      {screen === "quiz" && (
        <section className="quiz" aria-live="polite">
          <div className="progress-row">
            <span>{question.section}</span>
            <span>
              {String(current + 1).padStart(2, "0")} / {QUESTIONS.length}
            </span>
          </div>
          <div className="progress-track" aria-label={`Question ${current + 1} of ${QUESTIONS.length}`}>
            <div style={{ width: `${((current + 1) / QUESTIONS.length) * 100}%` }} />
          </div>

          <div className="question-card" key={current}>
            <p className="question-kicker">Which answer sounds most like you?</p>
            <h1>{question.prompt}</h1>
            <div className="options" role="group" aria-label="Answer choices">
              {question.options.map((option, index) => {
                const selected = answers[current] === index;
                return (
                  <button
                    key={option.text}
                    className={`option ${selected ? "selected" : ""}`}
                    onClick={() => setAnswers((previous) => ({ ...previous, [current]: index }))}
                    aria-pressed={selected}
                  >
                    <span className="option-letter">{optionLetters[index]}</span>
                    <span>{option.text}</span>
                    <span className="option-check" aria-hidden="true">✓</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="quiz-nav">
            <button
              className="back-button"
              onClick={() => setCurrent((value) => Math.max(0, value - 1))}
              disabled={current === 0}
            >
              ← Back
            </button>
            <span className="keyboard-note">Keys 1–4</span>
            <button className="next-button" onClick={goForward} disabled={answers[current] === undefined}>
              {current === QUESTIONS.length - 1 ? "See my profile" : "Next"} →
            </button>
          </div>
        </section>
      )}

      {screen === "results" && (
        <section className="results" aria-labelledby="results-title">
          <div className="results-hero">
            <p className="eyebrow">Your top two patterns</p>
            <h1 id="results-title">
              {profile[0].name} <span>×</span> {profile[1].name}
            </h1>
            <p>
              Your answers point most strongly toward {profile[0].essence.toLowerCase()} and{" "}
              {profile[1].essence.toLowerCase()}. Together, they help explain how you approach tasks
              and make the most of your work.
            </p>
            <div className="results-actions">
              <button className="primary-button" onClick={copyProfile}>Copy my profile</button>
              <button className="secondary-button" onClick={shareTest}>Invite a friend ↗</button>
            </div>
          </div>

          <div className="top-profile">
            <div className="section-heading">
              <p>Your strongest tendencies</p>
              <span>TOP 5</span>
            </div>
            {profile.slice(0, 5).map((item, index) => (
              <article className="profile-row" key={item.id}>
                <span className="profile-rank">{String(index + 1).padStart(2, "0")}</span>
                <div className="profile-main">
                  <div className="profile-title-line">
                    <h2>{item.name}</h2>
                    <strong>{item.percent}%</strong>
                  </div>
                  <p>{item.essence}</p>
                  <div className="result-track"><div style={{ width: `${item.percent}%`, background: item.color }} /></div>
                </div>
              </article>
            ))}
          </div>

          <div className="interpretation-grid">
            <article className="interpretation-card strength-card">
              <p className="card-label">What works in your favor</p>
              <h2>Strengths</h2>
              <ul>
                {profile.slice(0, 3).map((item) => <li key={item.id}>{item.strength}</li>)}
              </ul>
            </article>
            <article className="interpretation-card blind-card">
              <p className="card-label">What to pay attention to</p>
              <h2>Blind spots</h2>
              <ul>
                {profile.slice(0, 3).map((item) => <li key={item.id}>{item.blind}</li>)}
              </ul>
            </article>
          </div>

          <div className="all-scales">
            <div className="section-heading">
              <p>Full profile</p>
              <span>12 scales</span>
            </div>
            <div className="scale-grid">
              {profile.map((item) => (
                <article key={item.id}>
                  <div>
                    <span className="scale-dot" style={{ background: item.color }} />
                    <h3>{item.name}</h3>
                    <strong>{item.percent}%</strong>
                  </div>
                  <p>{item.essence}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="result-note">
            <p>
              The percentages show how strongly each tendency appears relative to the others
              in your own profile.
            </p>
            <button onClick={resetTest}>Retake the test</button>
          </div>
        </section>
      )}

      {notice && <div className="toast" role="status">{notice}</div>}
    </main>
  );
}
