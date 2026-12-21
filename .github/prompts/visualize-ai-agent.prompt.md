---
description: Build a one-page interactive visual that explains what an AI agent and its harness are
agent: agent
argument-hint: "[language] [audience] [example task]"
---

# Visualize: what is an AI agent, and what is its harness?

Create one self-contained interactive HTML page that teaches the idea below.

- Language of all visible text: ${input:language:English}
- Audience: ${input:audience:developers who have used a chatbot but never built an agent}
- Example task the agent solves: ${input:task:Will Paris or Rome be warmer tomorrow?}
- Output file: ${input:output:agent-visual.html}

If the output file already exists, ask before overwriting it. Do not change any other file.

## The idea to teach

**An AI agent is an LLM that works toward a goal in a loop: it observes, decides the next step, acts through tools, and repeats until the goal is met.**

The test for "is it an agent?" is: **who picks the next step?**

| System | What it does | Who picks the next step |
|---|---|---|
| LLM | Predicts text from its training data and the prompt | Nobody, there is one step |
| Augmented LLM | Also gets tools, memory and retrieval, on a fixed route | The developer |
| LLM agent | Chooses which tool to use, when, and when to stop | The LLM |

Autonomy is a scale, not a switch: the more the LLM decides, the more agentic the system.

**LLM + harness = agent.** The harness is everything around the model: it builds the prompts, runs the tools, stores the session, and enforces guardrails. The same LLM in a different harness behaves like a different agent.

The parts of an agent:

| Part | Function |
|---|---|
| Observe | Turns user input and tool results into text the LLM can read |
| Memory | Short-term: the context window. Long-term: an external store, searched when needed |
| Plan | The LLM breaks the goal into steps, picks the next one, and revises after feedback |
| Act | Calls a tool. The LLM only writes the call; the harness runs it |
| Environment | Everything outside the agent: APIs, web, files, databases |

## What to build

1. **Definition.** The bold sentence above and "LLM + harness = agent", at the top of the page. Use one color for the LLM and one for the harness everywhere.
2. **Comparison switch.** Three options: LLM, Augmented LLM, Agent. Switching keeps the same example task and the same diagram, and shows only the parts and arrows that system has. State who picks the next step.
3. **Agent loop diagram (inline SVG).** This is the main element.
   - Nodes: User, Observe, Plan (LLM), Memory, Act (tools), Environment.
   - Put Plan (the LLM) inside a shaded zone labelled "Harness" that also holds Observe, Memory and Act. In the Augmented LLM view, label that zone as the developer's fixed code and remove the arrow from Plan to Act.
   - A dashed boundary marks the agent. User and Environment are outside it.
   - Arrows: User → Observe → Plan → Act → Environment → Observe, Plan ↔ Memory, and Plan → User for the final answer.
   - Arrows must not cross nodes or labels.
4. **Step player.** Play/Pause, Next, Reset, and a step counter. Each step highlights the active nodes and arrows, shows one or two sentences about what happens, and updates a visible list of what is in memory.
   - Each step says who is working, the LLM or the harness, and what text or call is passed on. For harness steps, highlight the job: build prompts, run tools, store the session, or enforce guardrails.
   - Script at least two full loops for the example task, so the reader sees the agent notice that something is missing and decide to continue.
   - End with a step where the LLM decides the goal is met and answers.
5. **Same LLM, different harness.** Three short examples (such as chat, research and coding) that differ in tools, session and guardrails, and so in what the agent can do.
6. **Parts table.** Each part, whether the LLM or the harness does it, its function, and what goes wrong without it. Include guardrails.

## Technical rules

- One HTML file with inline CSS and JavaScript. No libraries, build step, network requests or API keys.
- Keep the steps in one array of plain objects (active parts, title, text, memory entries), so the example is easy to replace. Render the interface from that array.
- Support light and dark themes with `prefers-color-scheme`, and turn off motion with `prefers-reduced-motion`.
- Controls are real `<button>` elements with visible focus. Give the SVG a `<title>` and `<desc>`, and put step text in an `aria-live="polite"` region. Never show state by color alone.
- The page must work at 375 px width without the page itself scrolling sideways.

## Accuracy rules

- Label the run as a scripted example. Do not present invented tool results as real data.
- Do not say the agent "understands", "wants" or "is conscious".
- Do not say an LLM with one tool is automatically an agent. The difference is who controls the steps.

## Before you finish

Check each point and fix any failure:

- Next reaches the last step, Reset returns to the first, and Play never runs two timers.
- Memory at each step contains only what the agent has observed so far.
- All three comparison options show the correct parts.
- The browser console has no errors.

Then report the file path and say which of these checks you actually ran.

---

Concept sources: [A Visual Guide to LLM Agents](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-llm-agents) and [A Visual Guide to Agent Harnesses](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses) by Maarten Grootendorst. Make an original diagram; do not copy the articles' figures.
